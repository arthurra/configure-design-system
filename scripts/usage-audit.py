#!/usr/bin/env python3
"""Finds which Configure apps used each component, for the "Used in" line of its page.

    python3 scripts/usage-audit.py            writes examples/used-in.json
    python3 scripts/usage-audit.py --report   also prints the classes and the apps

For each example file in examples/components, examples/forms and examples/layouts:
1. Take the classes of its markup.
2. Keep the classes that its partial defines (src/**/_<name>.scss or src/**/<name>s/).
   The search uses the classes, not the file name: the tabs partial defines `tab-container`.
3. Look for an element with one of those classes in the view templates of each app
   repository (Razor, cshtml and Flask HTML).

   A class counts only if its block has the name of the component (`tab-container` for
   tabs, `select-tile` for select-tile-list). On a form page, `form-group` classes count
   also, but only those that no other page has (`form-group--select`).
4. Look also for the names that the apps used before the merge renamed the classes
   (FORMER, from docs/provenance.md). The apps wrote `ghost`, not `skeleton`.

The app repositories are private and are not part of this repository. By default the
script expects them beside it (../Atlas, ../Configure.Client, ...). Set CONFIGURE_APPS
to read them from a different folder.

Limits: this reads source templates, not rendered screens. Markup in Razor, HTML and
Jinja comments is ignored. A class that only code writes (a C# or JavaScript string) is
not found. The file has no counts: counts from templates are easy to get wrong.
"""
import collections, datetime, glob, json, os, re, sys

APPS = {  # repository folder -> product name on the page
    "Atlas": "Configure marketplace",
    "Configure": "Configure marketplace",
    "Configure.Client": "Configure marketplace",
    "SellerPortal": "Seller portal",
    "SellerPortal.Python": "Seller portal",
    "Configure Approvals": "Approvals prototype",
}
GROUPS = ("components", "forms", "layouts")
FORMER = {  # page -> the classes of the apps that the merge renamed (docs/provenance.md, parts 4 and 5)
    "components/skeleton": ["ghost", "ghost-image", "ghost-image--avatar"],
    "components/popover": ["has-popover", "has-popover--right"],
    "components/card": ["card--ghost", "card--hover"],
    "components/tag": ["tag--white"],
    "components/button": ["button--white", "button--pressed"],
    "forms/keyvalue": ["form-group--keyvalue-grid", "form-group__input-keyvalue-key", "form-group__input-keyvalue-value"],
}
SKIP = {"bin", "obj", "node_modules", ".git", "venv", ".venv", "__pycache__", "wwwroot", "lib", "publish", "static", ".vs"}
VIEWS = (".razor", ".cshtml", ".html")
CLASS_ATTR = re.compile(r"""class\s*=\s*(?:"([^"]*)"|'([^']*)')""")
COMMENTS = re.compile(r"@\*.*?\*@|<!--.*?-->|\{#.*?#\}", re.S)
SCSS_COMMENTS = re.compile(r"/\*.*?\*/|//[^\n]*", re.S)

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)


def partials_for(name):
    """The same rule as the site (playground/site/site.js, tokensFor)."""
    found = glob.glob(os.path.join(root, "src", "**", "*.scss"), recursive=True)
    return sorted(p for p in found if p.endswith(f"/_{name}.scss") or f"/{name}s/" in p)


def defined_classes(paths):
    """Each class that the partials can produce: `.name`, and `name` + each `&__x` or `&--x`."""
    names, suffixes = set(), set()
    for p in paths:
        with open(p) as f:
            css = SCSS_COMMENTS.sub("", f.read())
        names |= set(re.findall(r"\.([A-Za-z][\w-]*)", css))
        suffixes |= set(re.findall(r"&((?:__|--)[\w-]+)", css))
    stems = set(names)
    for _ in range(2):  # two levels of nesting: &__part { &--modifier }
        stems |= {n + s for n in stems for s in suffixes}
    return stems


def markup_classes(path):
    with open(path) as f:
        html = f.read()
    out = set()
    for a, b in CLASS_ATTR.findall(html):
        out |= set((a or b).split())
    return out


def block_of(cls):
    return re.split(r"__|--", cls)[0]


def named_for(block, name):
    """`tab-container` is named for tabs, `select-tile` for select-tile-list, `filter-group` for filters."""
    stem = name[:-1] if name.endswith("s") else name
    return block == stem or block.startswith(stem + "-") or ("-" in block and stem.startswith(block + "-"))


def app_classes(folder):
    """Each class in the view templates of one repository."""
    out = set()
    for path, dirs, files in os.walk(folder):
        dirs[:] = [d for d in dirs if d not in SKIP]
        for name in files:
            if name.endswith(VIEWS):
                with open(os.path.join(path, name), errors="replace") as f:
                    source = COMMENTS.sub("", f.read())
                for a, b in CLASS_ATTR.findall(source):
                    out |= set((a or b).split())
    return out


def main():
    apps_root = os.environ.get("CONFIGURE_APPS", os.path.dirname(root))
    in_apps = {folder: app_classes(os.path.join(apps_root, folder)) for folder in APPS}

    pages = {}
    for group in GROUPS:
        for path in sorted(glob.glob(os.path.join(root, "examples", group, "*.html"))):
            name = os.path.basename(path)[:-5]
            pages[f"{group}/{name}"] = markup_classes(path) & defined_classes(partials_for(name))

    owners = collections.Counter(c for classes in pages.values() for c in classes)
    result = {}
    for page, classes in pages.items():
        group, name = page.split("/")
        own = {c for c in classes if named_for(block_of(c), name)}
        if group == "forms":
            own |= {c for c in classes if block_of(c) == "form-group" and (owners[c] == 1 or name == "form-group")}
        former = set(FORMER.get(page, []))
        repos = [folder for folder in APPS if (own | former) & in_apps[folder]]
        result[page] = {
            "classes": sorted(own),
            "formerClasses": sorted(former),
            "repositories": repos,
            "apps": list(dict.fromkeys(APPS[r] for r in repos)),
        }

    out = os.path.join(root, "examples", "used-in.json")
    with open(out, "w") as f:
        json.dump({
            "measured": datetime.date.today().isoformat(),
            "method": "Each page lists the apps whose view templates (Razor, cshtml, Flask HTML) contain a class of the component. Source templates, not rendered screens. Commented markup is ignored.",
            "pages": result,
        }, f, indent=2)
        f.write("\n")
    print(f"{len(result)} pages -> {os.path.relpath(out, root)}")
    if "--report" in sys.argv:
        for page, r in result.items():
            print(f"{page}: {', '.join(r['repositories']) or 'NONE'}  [{' '.join(sorted({block_of(c) for c in r['classes']})) or 'no classes'}{' + former' if r['formerClasses'] else ''}]")


if __name__ == "__main__":
    main()
