// One page for each example file and each text page of the Overview group.
import { loadSite } from "./_lib/source.js";
import { docPage } from "./_lib/render.js";

export default class {
  async data() {
    const { pages } = await loadSite();
    return {
      docs: pages,
      pagination: { data: "docs", size: 1, alias: "doc" },
      permalink: (data) => `${data.doc.id}/index.html`,
    };
  }

  render({ doc, docs }) {
    return docPage(doc, docs);
  }
}
