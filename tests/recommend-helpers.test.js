const test = require("node:test");
const assert = require("node:assert/strict");

const {
    sanitizeInput,
    buildFilterUrl,
    buildLookupUrl,
    jsonResponse
} = require("../netlify/functions/recommend-helpers");

test("sanitizeInput trims and lowercases", () => {
    assert.equal(sanitizeInput("  Chicken  "), "chicken");
});

test("sanitizeInput returns empty string for missing input", () => {
    assert.equal(sanitizeInput(undefined), "");
});

test("buildFilterUrl returns correct ingredient url", () => {
    assert.equal(
        buildFilterUrl("chicken breast"),
        "https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken%20breast"
    );
});

test("buildLookupUrl returns correct lookup url", () => {
    assert.equal(
        buildLookupUrl("52772"),
        "https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772"
    );
});

test("jsonResponse builds correct response object", () => {
    const result = jsonResponse(200, { ok: true });

    assert.equal(result.statusCode, 200);
    assert.equal(result.body, JSON.stringify({ ok: true }));
});