// Smoothie Class
class Smoothie {
    constructor(size, base, ingredients, sweetness, toppings) {
        this.size = size;
        this.base = base;
        this.ingredients = ingredients;
        this.sweetness = sweetness;
        this.toppings = toppings;
    }

    describe() {
        return `
        Size: ${this.size}<br>
        Base: ${this.base}<br>
        Ingredients: ${this.ingredients.join(", ") || "None"}<br>
        Sweetness: ${this.sweetness}<br>
        Toppings: ${this.toppings.join(", ") || "None"}
        `;
    }
}

// Event Listener
document.getElementById("orderBtn").addEventListener("click", function () {

    const size = document.getElementById("size").value;
    const base = document.getElementById("base").value;
    const sweetness = document.getElementById("sweetness").value;

    // Get ingredients
    const ingredients = Array.from(document.querySelectorAll(".ingredient:checked"))
        .map(item => item.value);

    // Get toppings
    const toppings = Array.from(document.querySelectorAll(".topping:checked"))
        .map(item => item.value);

    // Create Smoothie Object
    const smoothie = new Smoothie(size, base, ingredients, sweetness, toppings);

    // Output to HTML
    document.getElementById("output").innerHTML = smoothie.describe();
});
