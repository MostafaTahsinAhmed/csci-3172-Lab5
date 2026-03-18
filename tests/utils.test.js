const test = require("node:test");
const assert = require("node:assert/strict");

const {
    formatTitle,
    sanitizeText,
    buildRecipeCard,
    getNoResultsMessage,
    getLoadingMessage,
    getErrorMessage
} = require("../js/utils");

test("formatTitle capitalizes first letter", () => {
    assert.equal(formatTitle("pizza"), "Pizza");
});

test("formatTitle returns empty string for empty input", () => {
    assert.equal(formatTitle(""), "");
});

test("sanitizeText trims spaces", () => {
    assert.equal(sanitizeText("  chicken  "), "chicken");
});

test("sanitizeText returns empty string for null", () => {
    assert.equal(sanitizeText(null), "");
});

test("buildRecipeCard includes meal name, image and button", () => {
    const meal = {
        idMeal: "12345",
        strMeal: "Chicken Curry",
        strMealThumb: "https://example.com/chicken.jpg"
    };

    const card = buildRecipeCard(meal);

    assert.match(card, /Chicken Curry/);
    assert.match(card, /https:\/\/example\.com\/chicken\.jpg/);
    assert.match(card, /data-id="12345"/);
    assert.match(card, /View Recipe/);
});

test("getNoResultsMessage returns correct text", () => {
    assert.match(getNoResultsMessage(), /No recipes found/);
});

test("getLoadingMessage returns loading text", () => {
    assert.match(getLoadingMessage(), /Loading/);
});

test("getErrorMessage returns error text", () => {
    assert.match(getErrorMessage(), /Error retrieving recipes/);
});