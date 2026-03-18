document.getElementById("recipeForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const ingredientInput = document.getElementById("ingredient");
    const ingredient = window.recipeUtils.sanitizeText(ingredientInput.value);
    const results = document.getElementById("results");

    results.innerHTML = window.recipeUtils.getLoadingMessage();

    try {
        const response = await fetch("/.netlify/functions/recommend?ingredient=" + encodeURIComponent(ingredient));
        const data = await response.json();

        if (!response.ok) {
            results.innerHTML = `<p>${data.error || "Error retrieving recipes."}</p>`;
            return;
        }

        results.innerHTML = "";

        if (!data.meals) {
            results.innerHTML = window.recipeUtils.getNoResultsMessage();
            return;
        }

        data.meals.forEach(function (meal) {
            const div = document.createElement("div");
            div.classList.add("recipe");
            div.innerHTML = window.recipeUtils.buildRecipeCard(meal);
            results.appendChild(div);
        });

        const detailButtons = document.querySelectorAll(".details-btn");

        detailButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const mealId = this.getAttribute("data-id");
                getDetails(mealId);
            });
        });

    } catch (error) {
        console.error(error);
        results.innerHTML = window.recipeUtils.getErrorMessage();
    }
});

async function getDetails(id) {
    const modalBody = document.getElementById("modalBody");
    const modal = document.getElementById("recipeModal");

    modalBody.innerHTML = "<p>Loading recipe details...</p>";
    modal.style.display = "block";

    try {
        const response = await fetch("/.netlify/functions/recommend?id=" + encodeURIComponent(id));
        const data = await response.json();

        if (!response.ok || !data.meals) {
            modalBody.innerHTML = "<p>Could not load recipe details.</p>";
            return;
        }

        const meal = data.meals[0];

        modalBody.innerHTML = `
            <h2>${meal.strMeal}</h2>
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="modal-img">
            <p><strong>Category:</strong> ${meal.strCategory}</p>
            <p><strong>Area:</strong> ${meal.strArea}</p>
            <p><strong>Instructions:</strong></p>
            <p>${meal.strInstructions}</p>
        `;
    } catch (error) {
        console.error(error);
        modalBody.innerHTML = "<p>Error loading recipe details.</p>";
    }
}

document.getElementById("closeModal").addEventListener("click", function () {
    document.getElementById("recipeModal").style.display = "none";
});

window.addEventListener("click", function (event) {
    const modal = document.getElementById("recipeModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
});