// document.addEventListener("DOMContentLoaded", loadTasks);

// const taskInput = document.getElementById("task");
// const addTaskBtn = document.getElementById("addTask");
// const taskList = document.getElementById("taskList");
// const filterBtns = document.querySelectorAll(".filter-btn");

// addTaskBtn.addEventListener("click", addTask);
// taskList.addEventListener("click", manageTask);
// filterBtns.forEach(btn => btn.addEventListener("click", filterTasks));

// function addTask() {
//     const taskText = taskInput.value.trim();
//     if (taskText === "") return;

//     const task = {
//         text: taskText,
//         completed: false,
//     };

//     saveTaskToLocal(task);
//     taskInput.value = "";
//     displayTasks();
// }

// function manageTask(e) {
//     const target = e.target;
//     const tasks = getTasksFromLocal();
//     const index = target.parentElement.dataset.index;

//     if (target.classList.contains("delete-btn")) {
//         tasks.splice(index, 1);
//     } else {
//         tasks[index].completed = !tasks[index].completed;
//     }

//     saveTasksToLocal(tasks);
//     displayTasks();
// }

// function filterTasks(e) {
//     const filter = e.target.dataset.filter;
//     displayTasks(filter);
// }

// function displayTasks(filter = "all") {
//     const tasks = getTasksFromLocal();
//     taskList.innerHTML = "";

//     tasks.forEach((task, index) => {
//         if (filter === "completed" && !task.completed) return;
//         if (filter === "pending" && task.completed) return;

//         const li = document.createElement("li");
//         li.className = `task ${task.completed ? "completed" : ""}`;
//         li.dataset.index = index;
//         li.innerHTML = `
//             <span>${task.text}</span>
//             <button class="delete-btn">❌</button>
//         `;
//         taskList.appendChild(li);
//     });
// }

// function getTasksFromLocal() {
//     return JSON.parse(localStorage.getItem("tasks")) || [];
// }

// function saveTaskToLocal(task) {
//     const tasks = getTasksFromLocal();
//     tasks.push(task);
//     saveTasksToLocal(tasks);
// }

// function saveTasksToLocal(tasks) {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// function loadTasks() {
//     displayTasks();
// }


// x=5;
// y=6;
// z=x+y;
// console.log(z);
// let x =   2 + 3+5;
// console.log(x);

// var x = 10;
// {
//   // var x = 20;
//   // 
//   console.log(x)
  
// }

//  let y = 16+5+"nm";
//  console.log(y);
// let x = 999999999999999;
// let y = 9999999999999999;
// let x = (0.2 * 10 + 0.1 * 10) / 10;
// let y = 0.2+0.1;
// let x =  2 / 0;
// let y = -2 / 0;
// let x = 0xFF;
// console.log(x);

// console.log(y);
// let x = 123;
// let y = new Number(123);

// console.log(typeof y);
// function fn (a,b){

// }
// // fn.a=1;
// // fn.b=2;
// // fn.c=()=>{

// // }
// console.log(fn);

// let x = String(123);
// console.log(x, typeof x);

// let num = 12345;
// let num1 = num.toString();
// console.log(num, typeof num1);

// let num1 = num.toExponential()
// console.log(num1);

// let num = Number('123');
// console.log( typeof num);

// let num = parseInt('123$thiswill');
// console.log(num);

// let num1 = parseFloat('3.14*javascripot');
// console.log(num1);

// let num = Boolean('123')
// console.log(num);

// const s1 = "2 + 2"; // creates a string primitive
// const s2 = new String("2 + 2"); // creates a String object
// console.log(eval(s1)); // returns the number 4
// console.log(eval(s2)); // returns the string "2 + 2"

// let x= Number('nam');
// console.log(x, typeof x);

// let pattern = /e/;
// let x = pattern.test('Ladies and gentlemen');
// console.log(x);

// let txt = 'Ladies and gentlemen';
// let x = txt.match(/[abc]/ig);
// console.log(x);
// x=5;
// y=3;
// console.log(x==5&&y==5);

// let name = null;
// let text = "missing";
// let result = name ?? text;
// console.log(result);

// let a = 10;
// a<<=5;
// console.log(a);

// const a = 3;
// const b = -2;
// console.log(a > 0 && b > 0);

// let a = 5;
// console.log(a++); // 5 (then becomes 6)
// console.log(a);
// console.log(++a);

let person = {
    name: "Nandani",
    age:22,
    isstudent:true,
    greet: function(){
        console.log(`Hellow, my name is ${this.name} and I am ${this.age} year old`);
        
    }
}
person.greet();











 
