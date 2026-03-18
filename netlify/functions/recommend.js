const fetch = require("node-fetch");
const {
    sanitizeInput,
    buildFilterUrl,
    buildLookupUrl,
    jsonResponse
} = require("./recommend-helpers");

exports.handler = async function (event) {
    try {
        const ingredient = event.queryStringParameters?.ingredient;
        const id = event.queryStringParameters?.id;

        if (id) {
            const detailResponse = await fetch(buildLookupUrl(id));
            const detailData = await detailResponse.json();
            return jsonResponse(200, detailData);
        }

        const cleanIngredient = sanitizeInput(ingredient);

        if (!cleanIngredient) {
            return jsonResponse(400, { error: "Ingredient is required" });
        }

        const response = await fetch(buildFilterUrl(cleanIngredient));
        const data = await response.json();

        return jsonResponse(200, data);
    } catch (error) {
        console.error("Function error:", error);

        return jsonResponse(500, {
            error: "Failed to fetch recipes"
        });
    }
};