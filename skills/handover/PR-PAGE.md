# Pull Request Walkthrough

The page lets a reviewer check the direction of a PR without reading the whole diff: a small, exact part of the code, with each decision next to the code it shapes.

## Gather

- Read the description, the design documents it links or adds, the diff, the changed code at the head commit, and the unchanged code it relies on. Save the diff to `tmp/pr.diff` and search it there. Never check out, pull or stash in a working copy you were not given.
- Read the open review threads that people, not bots, started. Only GraphQL (`pullRequest.reviewThreads`, `isResolved`) tells open from resolved.
- Judge what you read as [product judgment](../../coding/product-judgment.md) describes.

## Page Order

The reader may know the product but not this PR. Explain each code or domain term the first time. Leave out what the PR does not have.

1. **Header:** title, problem and solution in a few plain sentences, the shown-lines line, and **Check these**.
2. **Product behavior:** who uses this, and what they do and see before and after, including when it goes wrong. If users see no change, say who notices it or what it prepares.
3. **Real-world examples:** concrete flows with real names, numbers and timing ("a trader buys 0.01 BTC at $98,000; 40% fills, so ..."), covering the main path and each ending that matters.
4. **Diagrams:** at least one when the PR has a flow. Follow the diagrams topic of the artifact server's `guide` tool.
5. **Decisions** that cover the whole PR; put the others in the section they shape.
6. **Code,** one section per system part, producer before consumer. Name it after the part, not a file, and open with what it does for the user.
7. **Tests,** then **Verified** and **Remaining.**

## Code

- Show signatures and contracts between parts (both ends), hot paths, comments that explain a why, removed safety nets, and legacy paths that stay.
- Leave out imports, input guards, internal helpers, test bodies, generated files, and code that only moved. Show a repeated change once and name the other places.
- Use unified diff lines, shortened with the language's comment syntax inside the enclosing declaration. Shorten both sides the same way, so only real changes are `+` or `-`. Link each caption to the line at the head commit.
- Prose says only what the code cannot. Keep shown lines under 20% of the PR's changed lines, and much lower for large PRs.

## Decisions

Take them from the description. If it has none, use the choices the description or comments state, mark them implicit, and tell the user to add them. Write each for a reader who has not seen the code: what was chosen, what it means in practice, what it costs, and why not the alternatives. Put code names in brackets after the plain words. The author's reason is not the verdict: when a decision hurts users, add it to **Check these** with an example and a better option.

## Tests

List every test added, removed or changed in what it checks, by file and describe block, with names in words. Read each body first: when a name claims something no assertion checks, name it after the assertions and add a callout. A renamed test with the same checks is `modified`, with the old name in its `title`.

## Check These

Put a callout next to the code for each mismatch between description and code or setting and comment, each value that looks wrong, and each behavior that blocks or surprises users. Link them all from the header, and tell the user about them too.

## Markup

Copy [`template.html`](template.html) with `cp`, then edit only its `PR_` placeholders and the two comment slots. `PR_GENERATED` is the changed lines in generated or lock files (0 when none).

```html
<p class="note">Prose.</p>
<div class="example"><h3>Example: a trader's limit order fills</h3>
  <ol class="steps"><li>Step in plain words, with numbers.</li></ol></div>
<figure class="diagram"><svg viewBox="0 0 W H" role="img" aria-label="The claim">…</svg>
  <figcaption>What the diagram shows.</figcaption></figure>
<aside class="callout"><span class="label">Check</span>A finding.</aside>
<details class="decision"><summary>Choice<span class="tag">Implicit</span></summary>
  <div><p class="note">Why.</p><p><span class="label">Trade-off</span>…</p><p class="note"><span class="label">Alternatives</span>…</p></div></details>
<figure class="diff"><figcaption><a href="…/blob/<head sha>/<path>#L<n>">path</a></figcaption><pre>
 unchanged
+added
</pre></figure>
<div class="tests"><h3>test/file/path</h3><p>Describe block</p>
  <ul><li data-change="added|modified|removed">test name in words</li></ul></div>
```
