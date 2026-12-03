/** Transform parsed Markdown, never split fences or prose with string slicing. */
interface Node {
  type: string;
  depth?: number;
  value?: string;
  url?: string;
  name?: string;
  attributes?: Array<{ type: string; name: string; value: string }>;
  children?: Node[];
}

const marker = (node: Node | undefined, label: string) =>
  node?.type === "paragraph" &&
  node.children?.length === 1 &&
  node.children[0]?.type === "strong" &&
  node.children[0].children?.length === 1 &&
  node.children[0].children[0]?.value === label;

const element = (name: string, children: Node[]): Node => ({
  type: "mdxJsxFlowElement",
  name,
  attributes: [],
  children,
});

const SOURCE_TITLE = "Source files: ";

/**
 * Swap a standalone `[Source files: <id>](…)` paragraph for the source viewer.
 *
 * Walks the whole section instead of its top level because the manual steps are one
 * ordered list: the marker is a paragraph inside the second step, and a source block
 * inside that item is exactly where the reader copies it.
 */
function replaceSourceMarkers(node: Node): Node {
  const link = node.children?.[0];
  const title = link?.children?.[0]?.value;
  if (
    node.type === "paragraph" &&
    node.children?.length === 1 &&
    link?.type === "link" &&
    title?.startsWith(SOURCE_TITLE)
  ) {
    const id = title.slice(SOURCE_TITLE.length);
    if (!/^[a-z][a-z0-9-]*$/.test(id) || link.url !== `https://cadence.dev/r/${id}.json`)
      throw new Error("Invalid installation source link");
    return { ...element("InstallationSource", []), attributes: [{ type: "mdxJsxAttribute", name: "id", value: id }] };
  }
  if (node.children) node.children = node.children.map(replaceSourceMarkers);
  return node;
}

export function installationPlugin() {
  return (tree: Node) => {
    const nodes = tree.children ?? [];
    const start = nodes.findIndex(
      (node) => node.type === "heading" && node.depth === 2 && node.children?.[0]?.value === "Installation",
    );
    if (start < 0) return;
    let end = nodes.findIndex((node, index) => index > start && node.type === "heading" && node.depth === 2);
    if (end < 0) end = nodes.length;
    const section = nodes.slice(start + 1, end);
    const command = section.findIndex((node) => marker(node, "Command"));
    const manual = section.findIndex((node) => marker(node, "Manual"));
    if (command < 0 || manual < 0) return;
    nodes.splice(
      start + 1,
      end - start - 1,
      element("Installation", [
        element("InstallationCommand", section.slice(command + 1, manual)),
        element("InstallationManual", section.slice(manual + 1).map(replaceSourceMarkers)),
      ]),
    );
  };
}

/** Keep component containers outside prose scopes, then restart prose per panel. */
export function documentFlowPlugin() {
  return (tree: Node) => {
    const output: Node[] = [];
    let prose: Node[] = [];
    const flush = () => {
      if (prose.length) output.push(element("DocumentProse", prose));
      prose = [];
    };
    for (const node of tree.children ?? []) {
      if (node.type === "mdxJsxFlowElement" && node.name === "Installation") {
        flush();
        output.push(node);
      } else prose.push(node);
    }
    flush();
    tree.children = output;
  };
}
