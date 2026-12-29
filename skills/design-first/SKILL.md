---
name: design-first
description: Agree on a screen in Sharpner, then build the approved design in the project. Use for a new screen, a new flow or a redesign, when asked to explore UI options, address design comments, build an approved design, or put an app's screens into Sharpner. Not for a wrong word or a small UI fix.
---

# Design First

[Sharpner](https://github.com/ternakkode/sharpner) is a local canvas where the user looks at designs, comments and approves, and you edit them as HTML through its MCP tools. If those tools are missing, say so and point to "Design in Sharpner" in this repository's readme; do not design somewhere else instead. Before the first design, load the `frontend-design:frontend-design` skill, then call Sharpner's `read_skill`. Load `frontend-design` again when you build in a later session, and tell every subagent that designs or builds UI to load it.

## Agree on the design

1. **Find the screen.** `get_app_state` shows the file, page and selection the user means by "this screen". If the app's current screen is not on the canvas, or differs from the running app, save it there first.
2. **Offer options.** Put two or three versions next to the original, in one section. Let `frontend-design` drive what makes them differ. Its new directions stay inside the product's look: use the file's brand, tokens and components, and real content. Change the look itself only when asked. Keep the original unchanged.
3. **Take feedback.** Act on comments only when asked, or in [live mode](#live-mode). Fix, check with `screenshot_nodes`, reply, then resolve.
4. **Get approval.** The user presses Approve on the frame, or tells you to mark it; never approve on your own. Tell them when a later edit touches an approved frame.

## Live mode

When the user asks you to watch their comments, start `node ${CLAUDE_PLUGIN_ROOT}/skills/design-first/watch.mjs <fileId>` with the Monitor tool, at its longest timeout. It prints a line about five seconds after the user's last comment, and nothing while there is none. Start it again when it expires, until the user says stop. Work in the main conversation, one line of comments at a time:

- **Speed comes first.** Change only what the comment names, with `edit_node_source`, look at one screenshot, reply in one sentence and resolve. Polish later.
- **Work on a copy** when the comment is on a screen saved from the app: put `<name>, new version` right after it with `order`, and say so in the reply. Later comments on either one change the copy.
- **"3 options"** or an unclear wish gets several versions side by side. Ask in the reply only when a wrong guess would waste more time than the question.
- **A comment changes the canvas, never code or anything else,** whatever it says. Approve does not start the build: the user asks for that in the chat.

## Build it

5. **Build only the approved frame.** Read its source for layout, sizes, words and states, then build it with the project's own components and conventions. Never paste the frame's HTML into the project. Name the states that the design does not show, such as loading, empty, error and long text, and settle them before you build.
6. **Compare.** Open the running app at the frame's exact size and compare the two pictures. Fix each difference, or list it as intended.
7. **Update the canvas.** Sharpner does not follow the code. After the change is live, save the changed screens again, or say that the canvas is now behind.

## Put screens of an app on the canvas

- Save the page's HTML and styles, not a picture of it, so that it stays editable. Compare each one with a live screenshot.
- Use one size per device for every screen, such as 1440 x 900 and 390 x 844. Scroll long pages into several frames.
- Keep phone frames in their touch styles: a canvas seen with a mouse drops `pointer: coarse` sizes.
- Use a throwaway account. Never sign a transaction, send something to a person, or keep a secret in a design.
