"use strict"

class Order {
    #Pizza = false;
    #Medium = false;
    #Price = 0;

    constructor(pizzaOrCola = false, mediumOrSmall = false, price = 0) {
        this.#Pizza = pizzaOrCola;
        this.#Medium = bigOrSmall;
        this.#Price = price;
    }

    get PizzaOrCola(){
        return this.#Pizza ? "Pizza" : "Cola";
    }
    get MediumOrSmall(){
        return this.#Medium ? "Medium" : "Small";
    }
    get Price() {
        return this.#Price;
    }
}

const check = [];

while (true) {
    let select = prompt(`
        1. Add Order
        2. Finish ordering.`);
    
    if (select === '1') {
        let pizzaOrNot = Number(prompt(`
            1. Pizza
            2. Cola`));
        let MediumOrSmall = Number(prompt(`
            1. Medium
            2. Small`));
        let Price = Number(prompt(`
            Enter the price: `));
        check.push(new Order(pizzaOrNot === 1, mediumOrSmall === 1, Price));
        alert("Order added.");
    }
    else {
        let text = "";
        check.forEach((value) => text += `${value.MediumOrSmall} ${value.PizzaOrCola} for ${value.Price}$\n`);
        let cost = 0;
        check.forEach(value => {
            cost += value.Price;
        });
        text += `TOTAL COST:${cost}$`;
        console.log(text);
        pizzas = check.filter((value) => value.PizzaOrCola === "Pizza");
        let pizza_cost = 0;
        pizzas.forEach(value => pizza_cost += value.Price);
        colas = check.filter((value) => value.PizzaOrCola === "Cola");
        let cola_cost = 0;
        colas.forEach(value => cola_cost += value.Price);
        console.log(`
            ${pizza_cost}$ for all \u{1F355}s
            ${cola_cost}$ for all \u{1F9A4}s`);
    }
}