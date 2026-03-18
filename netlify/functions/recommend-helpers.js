function sanitizeInput(input) {
    if (!input) {
        return "";
    }

    return input.trim().toLowerCase();
}

function buildFilterUrl(ingredient) {
    return `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`;
}

function buildLookupUrl(id) {
    return `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`;
}

function jsonResponse(statusCode, data) {
    return {
        statusCode: statusCode,
        body: JSON.stringify(data)
    };
}

module.exports = {
    sanitizeInput,
    buildFilterUrl,
    buildLookupUrl,
    jsonResponse
};