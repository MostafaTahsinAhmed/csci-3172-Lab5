const test = require("node:test");
const assert = require("node:assert/strict");

const {
    sanitizeInput,
    buildFilterUrl,
    buildLookupUrl,
    jsonResponse
} = require("../netlify/functions/recommend-helpers");

test("ingredient is sanitized correctly", () => {
    assert.equal(sanitizeInput("  Beef  "), "beef");
});

test("filter url is built correctly", () => {
    assert.equal(
        buildFilterUrl("beef"),
        "https://www.themealdb.com/api/json/v1/1/filter.php?i=beef"
    );
});

test("lookup url is built correctly", () => {
    assert.equal(
        buildLookupUrl("52772"),
        "https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772"
    );
});

test("jsonResponse returns status and body", () => {
    const result = jsonResponse(400, { error: "Ingredient is required" });

    assert.equal(result.statusCode, 400);
    assert.equal(result.body, JSON.stringify({ error: "Ingredient is required" }));
});