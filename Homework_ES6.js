
// Task 1: Let, Const and Var
// 定义一个常量 name = "Alice"
const name = "Alice";
if (true) {
    // {} 内部使用const 重新声明一个常量name，是因为const有块级作用域， 
    // 只在当前的{}内有效，不会造成全局污染而覆盖外层的Alice。 
    const name = "Bob";
    console.log(name);
}
console.log(name);//外层的name常量仍然是Alice


// Task2: arrow function
const add = (a,b) => a+b;
console.log(add(2,3));
//普通函数的this值在运行时动态确定且可以改变的，在函数被调用时确定的。
//作为对象的方法被调用时， this指向改对象
// const people = {
//      name: 'tom',
//      sayHi: function () {
//           console.log(`hi, my name is ${this.name}`)
//      }
//  }
// people.sayHi() //hi, my name is tom
// 作为普通函数调用时，this通常指向全局对象window
// function showThis() {
//     console.log(this === window); 
// }// 打印 true (在浏览器中)

//箭头函数的没有自己的this，他会从定义它的父级（外层）作用域继承this值
//一旦箭头函数继承了父级作用域的this值，这个值在箭头函数内部就无法改变
// const people = {
//     name: 'tom',
//     sayHi: function () {
//         setTimeout(() => {
//             console.log(`hi, my name is ${this.name}`)
//         }, 1000);
//     }
// }
// people.sayHi()//hi, my name is tom

// Task3: Template Literals
let greeting = `Hello, ${name}!
Welcome to the course `
console.log(greeting);

// Task4: Destructing
const person = {
    name: "Alice",
    age: 25,
    city: "Sydney"
};
const {name:newName, age} = person;      
console.log(newName,age)  

function showPerson({name, age, city}) {
    console.log(`Name: ${name}, Age: ${age}, City: ${city}`)
}
showPerson(person)

// const showPerson = ({name, age, city}) => console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
// showPerson;

//Task 5: Default Parameters
const calculateArea = (width, height=width) => width * height;
console.log(calculateArea(2,5));
console.log(calculateArea(2,2));
console.log(calculateArea(2));

//Task 6:Rest/Spread operator
function sum(...nums) {
    return nums.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1,2,3))
console.log(sum(2,3,4))

let arr1 = [1, 2];
let arr2 = [3, 4];
let concatArr = [...arr1,...arr2]
console.log(concatArr);