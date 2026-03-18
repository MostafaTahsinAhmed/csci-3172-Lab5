function formatTitle(title) {
    if (!title) {
        return "";
    }

    return title.charAt(0).toUpperCase() + title.slice(1);
}

function sanitizeText(value) {
    if (!value) {
        return "";
    }

    return value.trim();
}

function buildRecipeCard(meal) {
    return `
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <button class="details-btn" data-id="${meal.idMeal}">View Recipe</button>
    `;
}

function getNoResultsMessage() {
    return "<p>No recipes found for that ingredient.</p>";
}

function getLoadingMessage() {
    return "<p>Loading...</p>";
}

function getErrorMessage() {
    return "<p>Error retrieving recipes.</p>";
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        formatTitle,
        sanitizeText,
        buildRecipeCard,
        getNoResultsMessage,
        getLoadingMessage,
        getErrorMessage
    };
}

if (typeof window !== "undefined") {
    window.recipeUtils = {
        formatTitle,
        sanitizeText,
        buildRecipeCard,
        getNoResultsMessage,
        getLoadingMessage,
        getErrorMessage
    };
}