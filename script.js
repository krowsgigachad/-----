/* const title = document.getElementById("heading")
title.textContent = "Wednesday";
title.style.backgroundColor ="yellow";
title.style.textAlign ="center";

console.log(title); */

/* const Element = document.querySelector("h4");   // querySelector это выбирает что первым в списке. Если ul то он все выделет.
Element.style.backgroundColor= "gray";
Element.style.textAlign = "center"; */


/* const foods = document.querySelectorAll("p");

foods.forEach((food) => {
    food.style.backgroundColor = "green";
});

console.log(foods); */

// Объяснение

// querySelectorAll("p") — находит все элементы <p> на странице.

// forEach(...) — перебирает каждый найденный <p>.

// food.style.backgroundColor = "green" — делает фон этого <p> зелёным.

// console.log(foods) — выводит список найденных элементов в консоль (в браузере).

// То есть:

// Этот код красит все <p> теги в зелёный цвет.


/* const myElement = document.querySelector("h4");
myElement.classList.add("classforth"); */

/* const title = document.getElementById("main-title");
const desc = document.getElementById("description");
const button = document.getElementById("changeBtn");

button.addEventListener("click", function () {
    title.textContent = "Title has changed";
    desc.textContent = "Paragraph has changed also";
    desc.classList.toggle("big");
});
 */

const form = document.getElementById("subscribe-form");
    form.addEventListener("submit", function(event) {
        event.preventDefault();
const emailInput = document.getElementById("our_email");

const emailValue =emailInput.value;

alert("Спасибо за регистрацию " + emailValue);

    })



