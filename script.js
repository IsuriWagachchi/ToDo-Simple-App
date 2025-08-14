/*
console.log("Hello Learners!");

const marks = 89;

if (marks >= 90) {
  console.log("A");
} else if (marks >= 80) {
  console.log("B");
} else if (marks >= 70) {
  console.log("C");
} else if (marks >= 60) {
  console.log("D");
} else {
  console.log("F");
}
*/

// for (let i = 1; i <= 10; i=i+1) {
//   console.log(i);
// }

// let i = 1;
// while (i <= 10) {
//   console.log(i);
//   i = i + 1;
// }

// const add = (a, b) => {
//   const sum = a + b;
//   return sum;
// };

// const sum = add(1, 2);
// console.log(sum);

// let x = 10;

// const greet = () => {
//   let x = 20;
//   console.log("Inside the function", x);
// };

// greet();
// console.log("Outside the function", x);

// const userName = "Manupa";
// const userAge = 25;
// const userCity = "Kadawatha";

// const user = {
//   name: "Manupa",
//   age: 25,
//   city: "Kadawatha",
// };

// console.log(user);

// user.age = 26;
// console.log(user);

// const nums = [1, 2, 3, 4, 5];

// console.log(nums);

// const evenNums = nums.filter((num) => {
//   return (num % 2 === 0);
// });

// console.log(evenNums);

const todoCreateButton = document.querySelector(".todo__create__button");
const todoInput = document.querySelector(".todo__input");
const todoContainer = document.querySelector(".todo__container");

const todoValues = [];
let todoElements = [];

todoCreateButton.addEventListener("click", () => {
  if (todoInput.value === "") {
    alert("Please enter a todo");
    return;
  }

  todoValues.push(todoInput.value);
  console.log(todoValues);

  todoElements = todoValues.map((todoValue) => {
    return `<div class="todo__item">
          <div class="todo__item__left">
            <input type="checkbox" id="completed" name="completed" />
            <span>${todoValue}</span>
          </div>
          <div class="todo__item__right">
            <svg
              class="todo__delete__button"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="red"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-trash"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </div>
        </div>`;
  });

  console.log(todoElements);
  todoContainer.innerHTML = todoElements.join(" ");
});