// The docs site. Templates are in site/. The pages come from examples/ and src/.
// Build the stylesheet first (npm run build): the site copies it from dist/.
import * as pagefind from "pagefind";

export default function (config) {
  config.setUseGitIgnore(false); // dist/ is in .gitignore, and the site copies it.
  config.ignores.add("node_modules/**");
  config.addPassthroughCopy({ dist: "dist", assets: "assets", "site/assets": "site-assets" });
  for (const dir of ["examples", "src", "dist", "site/_lib"]) config.addWatchTarget(dir);
  // The search index. Pagefind reads the pages that Eleventy wrote and puts the index in
  // _site/pagefind/. A page is in the index if it has data-pagefind-body.
  config.on("eleventy.after", async ({ dir }) => {
    const { index } = await pagefind.createIndex();
    const { page_count } = await index.addDirectory({ path: dir.output });
    await index.writeFiles({ outputPath: `${dir.output}/pagefind` });
    await pagefind.close();
    console.log(`[pagefind] ${page_count} pages in the search index`);
  });
  return { dir: { input: "site", output: "_site" } };
}
