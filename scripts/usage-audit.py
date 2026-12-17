#!/usr/bin/env python3
"""Measures how the Configure apps used one block of the design system.

    python3 scripts/usage-audit.py button examples/components/button.usage.json

Reads the view templates of the app repositories (Razor, cshtml and Flask HTML) and counts
every element that carries the block's class. The result is the evidence that a component
page shows under "In the apps". The app repositories are private and are not part of this
repository; by default the script expects them beside it (../Atlas, ../Configure.Client, ...).
Set CONFIGURE_APPS to read them from a different folder.

Limits: this counts source templates, not rendered screens. A component that renders in a
loop counts one time. Markup in Razor, HTML and Jinja comments is ignored. Labels come from
the text that follows the opening tag, so a button whose label is an expression has none.
"""
import collections, datetime, json, os, re, sys

APPS = {  # repository folder -> what it is
    "Atlas": "Configure marketplace, original app (Blazor Server)",
    "Configure": "Configure marketplace, relaunch (Blazor)",
    "Configure.Client": "Configure marketplace, relaunch client (Blazor WebAssembly)",
    "SellerPortal": "Seller portal, first version (Blazor)",
    "SellerPortal.Python": "Seller portal (Flask)",
    "Configure Approvals": "Approvals prototype (Blazor)",
}
SKIP = {"bin", "obj", "node_modules", ".git", "venv", ".venv", "__pycache__", "wwwroot", "lib", "publish", "static", ".vs"}
VIEWS = (".razor", ".cshtml", ".html")
TAG = re.compile(r"""<([A-Za-z][\w.]*)\b((?:[^<>"']|"[^"]*"|'[^']*')*)>([^<]{0,80})""", re.S)
CLASS = re.compile(r'class\s*=\s*"([^"]*)"')
COMMENTS = re.compile(r"@\*.*?\*@|<!--.*?-->|\{#.*?#\}", re.S)


def audit(block, root):
    apps, elements, modifiers, labels = [], collections.Counter(), collections.Counter(), collections.defaultdict(collections.Counter)
    checks = collections.Counter()
    for folder, what in APPS.items():
        views = using = count = 0
        for path, dirs, files in os.walk(os.path.join(root, folder)):
            dirs[:] = [d for d in dirs if d not in SKIP]
            for name in files:
                if not name.endswith(VIEWS):
                    continue
                with open(os.path.join(path, name), errors="replace") as f:
                    source = COMMENTS.sub("", f.read())
                views += 1
                found = []
                for el, attrs, after in TAG.findall(source):
                    m = CLASS.search(attrs)
                    if m and block in m.group(1).split():
                        found.append((el.lower(), m.group(1).split(), attrs, " ".join(after.split())))
                if not found:
                    continue
                using += 1
                count += len(found)
                per_view = collections.Counter()
                for el, classes, attrs, label in found:
                    elements[el] += 1
                    mods = [c for c in classes if c.startswith(block + "--") and "@" not in c] or ["(none)"]
                    for mod in mods:
                        modifiers[mod] += 1
                        per_view[mod] += 1
                        # In-app style guide pages label their samples "Primary Button" and so on.
                        if label and len(label) < 40 and not label.startswith("@") and not label.isdigit() and not label.endswith(" Button") and not re.search(r"[()<>{}=]", label):
                            labels[mod][label] += 1
                    if f"{block}--icon" in classes:
                        checks["iconOnly"] += 1
                        checks["iconOnlyWithLabel"] += bool(re.search(r"aria-label|title\s*=", attrs))
                    if re.search(r"\bdisabled\b", attrs):
                        checks["disabled"] += 1
                        checks["disabledWithMessage"] += "data-disabled-message" in attrs
                    checks["ariaPressed"] += "aria-pressed" in attrs
                for mod in (f"{block}--primary", f"{block}--cta"):
                    if per_view[mod]:
                        checks[f"viewsWith{mod.split('--')[1].title()}"] += 1
                        checks[f"viewsWithMoreThanOne{mod.split('--')[1].title()}"] += per_view[mod] > 1
        apps.append({"repository": folder, "what": what, "views": views, "viewsUsing": using, "elements": count})
    return {
        "block": block,
        "measured": datetime.date.today().isoformat(),
        "method": "Counted in the view templates of six app repositories (Razor, cshtml, Flask HTML). Source templates, not rendered screens. Commented markup is ignored.",
        "apps": apps,
        "total": {k: sum(a[k] for a in apps) for k in ("views", "viewsUsing", "elements")},
        "elements": dict(elements.most_common()),
        "modifiers": [{"class": m, "uses": n, "labels": labels[m].most_common(8)} for m, n in modifiers.most_common()],
        "checks": dict(checks),
    }


if __name__ == "__main__":
    block, out = sys.argv[1], sys.argv[2]
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.environ.get("CONFIGURE_APPS", os.path.join(here, "..", ".."))
    result = audit(block, root)
    with open(out, "w") as f:
        json.dump(result, f, indent=2)
        f.write("\n")
    t = result["total"]
    print(f"{block}: {t['elements']} elements in {t['viewsUsing']} of {t['views']} views -> {out}")
