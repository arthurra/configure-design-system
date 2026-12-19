// The docs site. Templates are in site/. The pages come from examples/ and src/.
// Build the stylesheet first (npm run build): the site copies it from dist/.
export default function (config) {
  config.setUseGitIgnore(false); // dist/ is in .gitignore, and the site copies it.
  config.ignores.add("node_modules/**");
  config.addPassthroughCopy({ dist: "dist", assets: "assets", "site/assets": "site-assets" });
  for (const dir of ["examples", "src", "dist", "site/_lib"]) config.addWatchTarget(dir);
  return { dir: { input: "site", output: "_site" } };
}
