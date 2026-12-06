//ex:
for(let i=1; i<=5; i++){
    console.log(i)
}
console.log("----------------")
for(let i=1; i<=5; ++i){
    console.log(i)
}

//ex:
const users = ["Karan", "Rahul", "Aman", "Rohit"];
for (let i = 0; i < users.length; i++) {
    console.log(users[i]);
    console.log(users.length);
}
//Loop ke andr function call
function printNumber(num) {
    console.log(num);
}

for (let i = 1; i <= 3; i++) {
    printNumber(i);
}
console.log("________________")
for (var i = 0; i < 3; i++) {
    console.log(i);
}
console.log("----------------")
console.log(i);

//ex:
// console.log("**************")
// for(let i=0;i<3;i++){
//     setTimeout(()=>{
//         console.log(i)
//     },1000)
// }

// console.log("**************")
// //ex:
// for (var i = 0; i < 3; i++) {
//     setTimeout(() => {
//         console.log(i);
//     }, 1000);
// }
console.log("**************")
//Ex:-
const numbers = [10, 20, 30, 40];

let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

console.log(sum);
console.log("**************")
//Ex:-
let a = 0;

while (a < 3) {
    console.log(a++);
}
console.log("**************")
let b = 0;

while (b < 3) {
    console.log(++b);
}
console.log("**************")
//ex:-
let c = 1;

do {
    console.log(c);
    c++;
} while (c <= 5);
console.log("**************")
//ex:-
let d=10;
do{
    console.log(d);
}while(d<5);
console.log("**************")
//ex:-
let e=100;
do{
    if(e===100){
        continue
    }
    console.log("continue result :",e);
}while(e<5);
console.log("**************")
//break function ko terminate nahi karta
function test() {

    for (let i = 1; i <= 5; i++) {

        if (i === 3) {
            break;
        }

        console.log(i);
    }

    console.log("Function continues");
}

test();
console.log("**************")
//ex:
for (let i = 1; i <= 3; i++) {

    for (let j = 1; j <= 2; j++) {
        console.log(i, j);
    }

}

console.log("**************")
//ex:
function A(){
let i = 1;

while (i <= 3) {

    let j = 1;

    while (j <= 2) {
        console.log(i, j);
        j++;
    }

    i++;
}
}
A()
console.log("**************")
//2D ARRAY
const matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];
for (let i = 0; i < matrix.length; i++) {

    for (let j = 0; j < matrix[i].length; j++) {

        console.log(matrix[i][j]);

    }

}
console.log("**************")
//Ex:
const numbers1 = [10, 20, 30, 40];
for (const number of numbers1) {
    console.log(number);
}
console.log("**************")
//Ex:
const names = ["Karan", "Rahul", "Aman"];

for (const name of names) {
    console.log(name);
}
console.log("**************")
//Ex
let count = 0;

for (const character of "Hello") {
    count++;
}
console.log(count)
console.log("**************")
//Ex
const numbers11 = [10, 20, 30];

for (let number1 of numbers11) {
    number1 = number1 * 2;
    console.log(number1);
}
console.log("**************")
//Ex

const user = {
    name: "Karan",
    age: 22,
    city: "Agra"
};

for (const key in user) {
    console.log(key);
}

console.log("**************")
const user1 = {
    name: "Karan",
    address: {
        city: "Agra",
        state: "UP"
    }
};
for (const key in user1) {
    console.log(typeof  key,user1[key]);
}
console.log("**************")
for (const key in user1) {
    if (typeof user1[key] === "object" && user1[key] !== null) {
        for (const nestedKey in user1[key]) {
            console.log(nestedKey, user1[key][nestedKey]);
        }
    }
}
console.log("**************")
const numbers2 = [10, 20, 30];

for (let number of numbers2 ) {
    number = number * 2;
    console.log(number);
}

console.log(numbers2);
//ex:
console.log("**************")
const users3 = [
    { name: "Karan", age: 22 }
];

for (const user of users3) {
    user.age = 23;
}
console.log(users3);
console.log("**************")
//ex:
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1000 },
    { name: "Keyboard", price: 2000 }
];
let total = 0;

for (const product of products) {
    total += product.price;
    console.log(product)
}

console.log(total);
console.log("**************")
var i;

for (var i = 0; i < 3; i++) {
    console.log("inner",i);
}

console.log(i);
console.log("**************")


for (var i = 0; i < 3; i++) {
    console.log("inner",i);
}

console.log(i);
console.log("**************")
const role = "admin";

switch (role) {

    case "admin":
        console.log("Admin dashboard");
        break;

    case "user":
        console.log("User dashboard");
        break;

    case "guest":
        console.log("Guest dashboard");
        break;

    default:
        console.log("Unknown role");
}
console.log("**************")
const role2 = "Software developer";

switch (role2) {

    case "developer":
        console.log("Write code");
        break;

    case "designer":
        console.log("Design UI");
        break;

    case "tester":
        console.log("Test application");
        break;

    default:
        console.log("Unknown role");
}
console.log("Button clicked");
console.log("dropdown menu")

