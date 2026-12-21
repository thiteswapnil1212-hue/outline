import normalizeNestedLists from "./normalizeNestedLists";

it("moves a list that is a direct child of a list into the preceding item", () => {
  expect(
    normalizeNestedLists(
      "<ul><li><p>One</p></li><ul><li><p>Nested</p></li></ul><li><p>Two</p></li></ul>"
    )
  ).toBe(
    "<ul><li><p>One</p><ul><li><p>Nested</p></li></ul></li><li><p>Two</p></li></ul>"
  );
});

it("leaves a correctly nested list unchanged", () => {
  const html =
    "<ul><li><p>One</p><ul><li><p>Nested</p></li></ul></li><li><p>Two</p></li></ul>";
  expect(normalizeNestedLists(html)).toBe(html);
});

it("leaves HTML without a list unchanged", () => {
  const html = "<p>One</p><p>Two</p>";
  expect(normalizeNestedLists(html)).toBe(html);
});
