import { getInstallationFiles } from "@/lib/installation";
import { CodeBlockLine } from "@/registry/cadence/code-block";
import { highlightSource } from "./highlight";
import { InstallationFiles } from "./installation-files";
import { SourceBlock } from "./source-block";

/** The shared tree every target starts with; the tabs show the path inside it. */
const TARGET_ROOT = "@components/cadence/";

/**
 * Step two of the manual install: the complete source of the files the copy needs.
 *
 * The files come from the installation closure, not from one payload, because a
 * component imports the shared `cadence/lib` runtime. One file is a plain block; two
 * or more become file tabs in one block, so the panel stays the same height whatever
 * the component and the reader switches instead of scrolling.
 */
export async function InstallationSource({ id }: { id: string }) {
  const files = await getInstallationFiles(id);
  const blocks = await Promise.all(
    files.map(async (file) => ({
      path: file.target.startsWith(TARGET_ROOT) ? file.target.slice(TARGET_ROOT.length) : file.target,
      target: file.target,
      source: file.content,
      lines: await highlightSource(file.content, file.target.endsWith(".css") ? "css" : "tsx"),
    })),
  );
  const only = blocks[0];

  return (
    <div data-component-source={id} data-not-typeset className="my-4 min-w-0">
      {blocks.length > 1 ? (
        <InstallationFiles files={blocks} />
      ) : only ? (
        <SourceBlock target={only.target} source={only.source}>
          {(only.lines ?? only.source.replace(/\n$/, "").split("\n")).map((line, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a source line's identity is its position.
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </SourceBlock>
      ) : null}
    </div>
  );
}
