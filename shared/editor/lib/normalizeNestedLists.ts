/**
 * Moves a list that is a direct child of another list into the preceding
 * list item, so pasted markup such as
 * `<ul><li>One</li><ul><li>Nested</li></ul><li>Two</li></ul>` becomes
 * `<ul><li>One<ul><li>Nested</li></ul></li><li>Two</li></ul>`.
 *
 * Without this the editor parser has no rule for a list inside a list and
 * wraps it in a new, empty list item.
 *
 * @param html the pasted HTML.
 * @returns the HTML with nested lists normalized, or the original HTML when
 * there is nothing to normalize.
 */
export default function normalizeNestedLists(html: string): string {
  if (!/<(ul|ol)[\s>]/i.test(html)) {
    return html;
  }

  const parsed = new DOMParser().parseFromString(html, "text/html");
  let changed = false;

  parsed.querySelectorAll("ul, ol").forEach((list) => {
    const parent = list.parentElement;
    if (parent?.tagName !== "UL" && parent?.tagName !== "OL") {
      return;
    }

    const previous = list.previousElementSibling;
    if (previous?.tagName === "LI") {
      previous.appendChild(list);
      changed = true;
    }
  });

  return changed ? parsed.body.innerHTML : html;
}
