# Attachment

> Displays file media, metadata, caller-owned upload state, and actions.

- Registry item: https://cadence.dev/r/attachment.json
- Install: `npx shadcn@latest add @cadence/attachment`
- Type: registry:ui
- Since: 0.5.0
- Motion recipes: data.transition, exit.fade, data.transition, geometry.resize, text.change, number.roll, state.color

## Installation

**Command**

```install
npx shadcn@latest add @cadence/attachment
```

The examples use lucide-react icons; run `pnpm add lucide-react` if needed. The file-selection example also installs Input; Button and the provider are Attachment dependencies.

```install
npx shadcn@latest add @cadence/input
```

**Manual**

1. Install the following dependencies:

   ```package-manager
   npm install @base-ui/react class-variance-authority motion clsx tailwind-merge
   ```

2. Copy and paste the following code into your project.

   [Source files: attachment](https://cadence.dev/r/attachment.json)

3. Update the import paths to match your project setup.

## Usage

This ready file has a native download link and an independent remove action. The caller chooses the removal focus destination.

```tsx
"use client";

import { FileTextIcon, XIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from "@/components/cadence/attachment";

const noteUrl = "data:text/plain;charset=utf-8,Project%20notes%0AReview%20the%20attachment%20examples.";

export function ReadyFile() {
  const [removed, setRemoved] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  return (
    <div ref={region} tabIndex={-1} className="max-w-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {removed ? (
        <p className="text-sm text-muted-foreground">No attached files.</p>
      ) : (
        <Attachment>
          <AttachmentMedia aria-hidden="true">
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>project-notes.txt</AttachmentTitle>
            <AttachmentDescription>Text file · 45 B</AttachmentDescription>
          </AttachmentContent>
          <AttachmentTrigger
            render={<a href={noteUrl} download="project-notes.txt" aria-label="Download project notes" />}
          />
          <AttachmentActions>
            <AttachmentAction
              aria-label="Remove project notes"
              onClick={() => {
                setRemoved(true);
                region.current?.focus();
              }}
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}
    </div>
  );
}
```

## Upload state

Pass all five caller-owned states directly: idle, uploading, processing, error and done. Uploading and processing pulse the filename; readable status and the supplied `data-state` value remain alongside it. These fixed cards do not upload anything. A busy region uses aria-busy; announce meaningful milestones in a separate polite status, rather than each percentage.

<ComponentExample name="upload-state" />

```tsx
import { FileTextIcon } from "lucide-react";
import { type ComponentProps } from "react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/cadence/attachment";

function FileTile({
  name = "project-notes.txt",
  description = "Text file · 45 B",
  ...props
}: ComponentProps<typeof Attachment> & { name?: string; description?: string }) {
  return (
    <Attachment {...props}>
      <AttachmentMedia aria-hidden="true">
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle title={name}>{name}</AttachmentTitle>
        <AttachmentDescription>{description}</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  );
}

export function UploadState() {
  const states = ["idle", "uploading", "processing", "error", "done"] as const;
  const descriptions = {
    idle: "Ready to upload",
    uploading: "Uploading · 64%",
    processing: "Processing file",
    error: "Upload failed · connection lost",
    done: "Upload complete",
  };
  return (
    <div className="flex w-full min-w-0 flex-wrap justify-center gap-3">
      {states.map((state) => (
        <FileTile
          key={state}
          state={state}
          name={`${state}.pdf`}
          description={descriptions[state]}
          aria-busy={state === "uploading" || state === "processing"}
        />
      ))}
    </div>
  );
}
```

## Images

Use AttachmentMedia variant="image" with a native image and meaningful alt text. These vertical cards compare a ready image with a dimmed processing preview. Supply the URL yourself; Attachment never creates or revokes object URLs. This static inline SVG has no object URL lifecycle. Horizontal cards remain the default, as shown in Sizes.

<ComponentExample name="images" />

```tsx
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/cadence/attachment";

const imageUrl =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23d4d4d8'/%3E%3Crect x='10' y='10' width='60' height='60' rx='6' fill='%23fafafa'/%3E%3Cpath d='M20 28h40M20 40h24M20 52h32' stroke='%2352525b' stroke-width='4'/%3E%3C/svg%3E";

export function Images() {
  return (
    <div className="flex max-w-full flex-wrap items-start justify-center gap-4">
      {(["done", "processing"] as const).map((state) => (
        <Attachment key={state} state={state} orientation="vertical" aria-busy={state === "processing"}>
          <AttachmentMedia variant="image">
            {/* biome-ignore lint/performance/noImgElement: Native images are the public AttachmentMedia composition. */}
            <img src={imageUrl} width={80} height={80} alt="Interface diagram" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle title={`${state}-diagram.svg`}>{state}-diagram.svg</AttachmentTitle>
            <AttachmentDescription>{state === "done" ? "SVG · 250 B" : "Processing preview"}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      ))}
    </div>
  );
}
```

## Sizes

The default, sm and xs sizes change spacing, text and icon media. Compare them independently of state and orientation; filenames remain in the DOM and truncate within the available width.

<ComponentExample name="sizes" />

```tsx
import { FileTextIcon } from "lucide-react";
import { type ComponentProps } from "react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/cadence/attachment";

function FileTile({
  name = "project-notes.txt",
  description = "Text file · 45 B",
  ...props
}: ComponentProps<typeof Attachment> & { name?: string; description?: string }) {
  return (
    <Attachment {...props}>
      <AttachmentMedia aria-hidden="true">
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle title={name}>{name}</AttachmentTitle>
        <AttachmentDescription>{description}</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  );
}

export function Sizes() {
  return (
    <div className="flex max-w-full flex-wrap items-center justify-center gap-4">
      {(["default", "sm", "xs"] as const).map((size) => (
        <FileTile key={size} size={size} name={`${size}-notes.txt`} description={`Size: ${size}`} />
      ))}
    </div>
  );
}
```

## Trigger and independent actions

AttachmentTrigger fills the card behind AttachmentActions. The native download link has an accessible name; Save toggles its own state without requesting a download. The disabled delete button stays disabled. This local text download uses a fixed data URL; an application supplies its own file URL and authorization. Default triggers are non-submitting buttons, and actions default to ghost Button with icon-xs size.

<ComponentExample name="trigger-and-actions" />

```tsx
"use client";

import { XIcon } from "lucide-react";
import { useState } from "react";
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentTitle, AttachmentTrigger } from "@/components/cadence/attachment";

const noteUrl = "data:text/plain;charset=utf-8,Project%20notes%0AReview%20the%20attachment%20examples.";

export function TriggerAndActions() {
  const [opened, setOpened] = useState(0);
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex min-w-0 max-w-full flex-col items-start gap-3">
      <Attachment>
        <AttachmentContent>
          <AttachmentTitle>review-notes.txt</AttachmentTitle>
          <AttachmentDescription>Download or save independently</AttachmentDescription>
        </AttachmentContent>
        <AttachmentTrigger
          aria-label="Download review notes"
          onClick={() => setOpened((n) => n + 1)}
          render={<a href={noteUrl} download="review-notes.txt" />}
        />
        <AttachmentActions>
          <AttachmentAction size="sm" onClick={() => setSaved((v) => !v)} aria-pressed={saved}>
            {saved ? "Saved" : "Save"}
          </AttachmentAction>
          <AttachmentAction aria-label="Delete locked review notes" disabled>
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <output className="text-sm text-muted-foreground">
        Downloads requested: {opened}; {saved ? "saved" : "not saved"}.
      </output>
    </div>
  );
}
```

## Scrollable groups

AttachmentGroup is always a horizontal snapping scroller. The first row contains horizontal cards and the second contains vertical cards; orientation belongs to each Attachment, not the group. Tab reaches each download link and reveals off-screen cards. A named, focusable group also supports native arrow-key scrolling. Keep min-width: 0 on its parent.

<ComponentExample name="scrollable-groups" />

```tsx
import { FileTextIcon } from "lucide-react";
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from "@/components/cadence/attachment";

const noteUrl = "data:text/plain;charset=utf-8,Project%20notes%0AReview%20the%20attachment%20examples.";

export function ScrollableGroups() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      {(["horizontal", "vertical"] as const).map((orientation) => (
        <AttachmentGroup
          key={orientation}
          tabIndex={0}
          role="group"
          aria-label={`${orientation} reference files`}
          className="w-full focus-visible:outline-2 focus-visible:outline-ring"
        >
          {[
            "research-notes-with-a-very-long-name.txt",
            "project-roadmap.txt",
            "interface-reference.txt",
            "meeting-notes.txt",
          ].map((name) => (
            <Attachment key={name} orientation={orientation} size="sm">
              <AttachmentMedia aria-hidden="true">
                <FileTextIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle title={name}>{name}</AttachmentTitle>
                <AttachmentDescription>Reference · text file</AttachmentDescription>
              </AttachmentContent>
              <AttachmentTrigger render={<a href={noteUrl} download={name} aria-label={`Download ${name}`} />} />
            </Attachment>
          ))}
        </AttachmentGroup>
      ))}
    </div>
  );
}
```

## Caller-owned file selection

The native Input owns its FileList, name and browser file selection. This example stores a File locally and exposes explicit simulation actions for progress, processing, completion, failure and retry; it never starts a request or validates the file. Inspect reads the selected metadata. Selection, reset and removal remain independent of the other examples. Reset clears the native input, and removal returns focus to that same input. A real application owns requests, errors, cancellation and cleanup.

<ComponentExample name="caller-owned-file-selection" />

```tsx
"use client";

import { FileTextIcon, XIcon } from "lucide-react";
import { type ComponentProps, useId, useRef, useState } from "react";
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle, AttachmentTrigger } from "@/components/cadence/attachment";
import { Button } from "@/components/cadence/button";
import { Input } from "@/components/cadence/input";

export function CallerOwnedFileSelection() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [state, setState] = useState<NonNullable<ComponentProps<typeof Attachment>["state"]>>("idle");
  const [notice, setNotice] = useState("No file selected. This example makes no requests.");
  const descriptions = {
    idle: "Selected locally · no upload started",
    uploading: "Local simulation · 64%",
    processing: "Local simulation · processing",
    error: "Caller supplied: connection lost",
    done: "Local simulation complete",
  };
  function update(next: typeof state) {
    setState(next);
    setNotice(descriptions[next]);
  }
  return (
    <form
      ref={form}
      onSubmit={(event) => event.preventDefault()}
      className="flex w-full min-w-0 max-w-lg flex-col items-start gap-3"
    >
      <label htmlFor={`${id}-file`} className="text-sm font-medium">
        Choose a local file (name only)
      </label>
      <Input
        ref={input}
        id={`${id}-file`}
        name="attachment"
        type="file"
        aria-describedby={`${id}-notice`}
        onChange={(event) => {
          const selected = event.target.files?.[0] ?? null;
          setFile(selected);
          setState("idle");
          setNotice(selected ? `Selected ${selected.name}; no request started.` : "No file selected.");
        }}
      />
      {file && (
        <Attachment
          state={state}
          aria-busy={state === "uploading" || state === "processing"}
          aria-invalid={state === "error" || undefined}
          aria-describedby={state === "error" ? `${id}-error` : undefined}
        >
          <AttachmentMedia aria-hidden="true">
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle title={file.name}>{file.name}</AttachmentTitle>
            <AttachmentDescription>{descriptions[state]}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentTrigger
            aria-label={`Inspect ${file.name}`}
            onClick={() => setNotice(`${file.name} · ${file.size} bytes · ${file.type || "unknown type"}`)}
          />
          <AttachmentActions>
            <AttachmentAction
              aria-label={`Remove ${file.name}`}
              onClick={() => {
                setFile(null);
                setState("idle");
                form.current?.reset();
                setNotice(`Removed ${file.name}`);
                input.current?.focus();
              }}
            >
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}
      {state === "error" && file && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          Connection lost. Retry when your application is ready.
        </p>
      )}
      <div className="flex max-w-full flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" disabled={!file} onClick={() => update("uploading")}>
          Start local simulation
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!file || state !== "uploading"}
          onClick={() => update("processing")}
        >
          Process locally
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!file || state !== "processing"}
          onClick={() => update("done")}
        >
          Finish locally
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={!file} onClick={() => update("error")}>
          Supply failure
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!file || state !== "error"}
          onClick={() => update("uploading")}
        >
          Retry locally
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            form.current?.reset();
            setFile(null);
            setState("idle");
            setNotice("Local selection reset.");
            input.current?.focus();
          }}
        >
          Reset selection
        </Button>
      </div>
      <p id={`${id}-notice`} role="status" className="max-w-full break-all text-sm text-muted-foreground">
        {notice}
      </p>
    </form>
  );
}
```

## Custom parts

Native root classes, styles and keyboard events pass through. Focus inspect uses a caller ref, and F2 inside the card focuses the same rendered button. The trigger uses Base UI render-function props; the independent download action demonstrates an anchor with Button callback classes and styles. Keep controls as siblings in the action layer rather than nesting them inside a trigger.

<ComponentExample name="custom-parts" />

```tsx
"use client";

import { useRef, useState } from "react";
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentTitle, AttachmentTrigger } from "@/components/cadence/attachment";
import { Button } from "@/components/cadence/button";

const noteUrl = "data:text/plain;charset=utf-8,Project%20notes%0AReview%20the%20attachment%20examples.";

export function CustomParts() {
  const trigger = useRef<HTMLButtonElement>(null);
  const [count, setCount] = useState(0);
  return (
    <div className="flex min-w-0 max-w-full flex-col items-start gap-3">
      <Attachment
        className="rounded-none"
        style={{ borderStyle: "dashed" }}
        onKeyDown={(event) => {
          if (event.key === "F2") trigger.current?.focus();
        }}
      >
        <AttachmentContent>
          <AttachmentTitle>custom-notes.txt</AttachmentTitle>
          <AttachmentDescription>F2 focuses the inspect button</AttachmentDescription>
        </AttachmentContent>
        <AttachmentTrigger
          ref={trigger}
          aria-label="Inspect custom notes"
          onClick={() => setCount((n) => n + 1)}
          render={(props) => <button {...props} type="button" data-caller-trigger="yes" />}
        />
        <AttachmentActions>
          <AttachmentAction
            render={<a href={noteUrl} download="custom-notes.txt" />}
            size="sm"
            className={(s) => (s.disabled ? "opacity-50" : "underline")}
            style={(s) => ({ fontWeight: s.disabled ? 400 : 600 })}
          >
            Download
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
      <Button variant="outline" size="sm" onClick={() => trigger.current?.focus()}>
        Focus inspect
      </Button>
      <output className="text-sm text-muted-foreground">Inspections: {count}</output>
    </div>
  );
}
```

## When to use

File previews in composers, upload lists, or message attachments with caller-owned
metadata and optional open/remove/retry actions.

## When not to use

Use Input for native file selection, Progress for a standalone percentage, and
Item for generic content that does not represent a file. Attachment does not
implement an uploader, drop zone, file parser or streaming message runtime.

## API

| Part | Props and defaults |
| --- | --- |
| `Attachment` | Native div props; state `done`, size `default`, orientation `horizontal` |
| `AttachmentMedia` | Native div props; variant `icon` or `image`, default `icon` |
| `AttachmentContent` | Native div props; wraps metadata |
| `AttachmentTitle` | Native span props; filename, supplied `data-state`, busy pulse while uploading or processing |
| `AttachmentDescription` | Native span props; metadata/status text |
| `AttachmentActions` | Native div props; independent action layer |
| `AttachmentAction` | All Button props; size `icon-xs`, variant falls back to `ghost` |
| `AttachmentTrigger` | Base UI useRender button props; type `button` without render; render element/function |
| `AttachmentGroup` | Native div props; horizontal scroll and snap |

Every part preserves its upstream `attachment-*` data-slot (root: `attachment`).
Native refs, styles and events pass through; classes merge last. Root and title
expose `data-state`, root also `data-size` and `data-orientation`; media exposes
`data-variant`. No File or request state is stored internally. There is no default
upload action.

## Motion contract

Authored intensity is **subtle**: Attachment coordinates one tile's presence, supplied media/state envelope, busy title, changed display text, direct quantities and its own measured box; the group keeps native scroll and snap placement.

| Cause / owner                                                          | Recipe / form                                            | Action                                                |
| ---------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| Tile insert / retained removal, Attachment                             | `data.transition/one-shot`, `exit.fade/one-shot`         | One tile opacity entrance or fade                     |
| Later media/action region insert, removal or preview replacement       | `data.transition/one-shot`, `exit.fade/one-shot`         | That region or preview envelope only                  |
| Supplied state change, Attachment and AttachmentMedia                  | `data.transition/one-shot`, `state.color/css-transition` | Scoped surface/foreground colour and preview envelope |
| Explicit title/description foreground                                  | `state.color/css-transition`                             | Scoped foreground colour                              |
| Uploading/processing title, AttachmentTitle                            | `data.transition/continuous`                             | Theme `--animate-pulse` opacity loop                  |
| Plain filename/description strings and structural revision, Attachment | `text.change/changed-runs`, `geometry.resize/measured`   | Changed-only opacity, then the owned tile box         |
| Direct numeric description quantity                                    | `number.roll/reels`                                      | Compact place-value reels                             |

Appearance, owned box, surface/foreground, changed strings and direct quantities
are default capabilities; Button keeps its own colour and press ownership on
`AttachmentAction`. One retained host carries each envelope: the tile, a later
region and the supplied preview never start a second writer for the same
property, and the group writes no tile geometry — native scroll and snap keep
placement. The overlay trigger adds no press scale because its hit geometry is
the whole tile and a caller-renderable overlay has no safe internal layer, so
the documented fallback applies.

Mount a tile inside `AnimatePresence` to retain its exit; without a surviving
owner, removal and region exit are immediate. An exiting tile or region is inert
and aria-hidden, keeps no tab stop and duplicates no id or caller ref. A state
change stops the busy loop on the same span; error and done cancel it
immediately rather than waiting for a cycle, and a zero duration commits the
semantic target, including colour.

## Keyboard interactions

Tab reaches triggers and actions separately. Enter/Space activate default buttons;
a rendered link uses native link behaviour. Disabled actions retain Button's native
semantics. A focusable group scrolls with arrow keys; Tab also reveals off-screen
interactive cards. Removal focus policy belongs to the caller.

## Accessibility

Name every icon-only action and overlay trigger, retain meaningful image alt text,
and describe failures in text. The trigger has a visible focus ring. Avoid nested
interactive elements inside triggers. Provide a polite live region for upload
milestones outside a busy region. Truncated filenames remain in the DOM; a title
attribute or your own details view can expose their full visual text.

## Validation and data ownership

The application owns native file input `name`, `accept`, `multiple`, `required`,
File objects, form submission, validation, upload progress, requests, cancel/retry,
URLs and URL cleanup. Attachment forwards `aria-invalid`/`data-invalid` when given;
`state="error"` only styles a supplied failure. It never decides which file is valid.
The Caller-owned file selection example reports a local filename and simulates milestones without requests. Its fixed failure is supplied by the caller, not inferred from the selected File.

## Responsiveness and performance

Cards cap at their parent's width; long names truncate. Groups scroll horizontally
with no document overflow when their parent can shrink. Large lists should be
paginated or virtualized by the application. The busy opacity loop is a CSS theme
animation with no per-frame JavaScript; a state change stops it on the same span. One committed revision measures the changed tile's own box, with no per-frame layout
read and no second writer over native scroll or snap placement. No @shadcn/react dependency or streaming runtime is needed for this pinned API.

## AI usage notes

Compose these nine parts; keep upload state and file lifecycle in your application.
Do not infer a network operation from the visual `state` value. Prefer stable file
IDs as keys so a progress update preserves focus and the native input. A streaming
message update owns its own text and never rebuilds the attachment list: the tile
keeps its supplied state and media while the surrounding conversation changes.
There is no message streaming dependency and no reason to remount a composer when a
file changes.

## Related components

[Button](/components/button) supplies actions, [Input](/components/input) supplies
native file selection, [Progress](/components/progress) displays known progress,
and [Code Block](/components/code-block) displays textual file contents.

---

Full index: https://cadence.dev/llms.txt
