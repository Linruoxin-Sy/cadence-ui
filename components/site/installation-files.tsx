"use client";

import { type ReactNode, useState } from "react";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockExpandButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockPanel,
  CodeBlockTab,
  CodeBlockTabs,
} from "@/registry/cadence/code-block";

/** One file of the manual install: its tab label, payload target and full source. */
export interface InstallationFile {
  /** The tab label and value: the target without the shared `cadence/` prefix. */
  path: string;
  /** The payload target, shown as the tab's tooltip and used for the copy title. */
  target: string;
  source: string;
  /** The source coloured at build time; `null` keeps it plain. */
  lines: ReactNode[] | null;
}

/** The fold every installation file shares with the standalone source block. */
export const INSTALLATION_MAX_LINES = 16;

function lineCount(source: string) {
  return source.replace(/\n$/, "").split("\n").length;
}

/**
 * The manual step's source: every file the install copies, one tab per file.
 *
 * A single file stays a plain block (see `InstallationSource`); a closure with two
 * or more files — a component plus the shared helpers it imports — becomes one
 * block whose header carries the file names and whose copy button copies the file
 * the reader is looking at. The selection is local to the block, so a component page
 * never inherits the package-manager choice or another block's fold.
 */
export function InstallationFiles({ files }: { files: InstallationFile[] }) {
  const [tab, setTab] = useState(files[0]?.path);
  const [expanded, setExpanded] = useState(false);
  const selected = files.find((file) => file.path === tab) ?? files[0];
  const long = selected ? lineCount(selected.source) > INSTALLATION_MAX_LINES : false;
  const copy = Object.fromEntries(files.map((file) => [file.path, file.source]));

  return (
    <CodeBlock
      data-installation-files
      tab={tab}
      onTabChange={setTab}
      maxLines={INSTALLATION_MAX_LINES}
      expanded={expanded}
      onExpandedChange={setExpanded}
    >
      <CodeBlockHeader>
        {/* A component and its shared runtime are thirty files or more. Wrapping the
            strip keeps every file named on screen; a single scrolling row hides most
            of them behind a hidden scrollbar. Below the tablet breakpoint the rows
            would outgrow the source, so the strip scrolls instead. */}
        <CodeBlockTabs
          label="Files"
          className="flex-1 flex-wrap overflow-visible max-sm:flex-nowrap max-sm:overflow-x-auto"
        >
          {files.map((file) => (
            <CodeBlockTab key={file.path} value={file.path} title={file.target}>
              {file.path}
            </CodeBlockTab>
          ))}
        </CodeBlockTabs>
        <CodeBlockActions className="self-start">
          <CodeBlockCopyButton values={copy} />
        </CodeBlockActions>
      </CodeBlockHeader>
      {files.map((file) => (
        <CodeBlockPanel key={file.path} value={file.path} lineNumbers>
          {(file.lines ?? file.source.replace(/\n$/, "").split("\n")).map((line, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a source line's identity is its position.
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockPanel>
      ))}
      {long && (
        <CodeBlockFooter className="min-h-[calc(--spacing(12)+1px)]">
          <CodeBlockExpandButton />
        </CodeBlockFooter>
      )}
    </CodeBlock>
  );
}
