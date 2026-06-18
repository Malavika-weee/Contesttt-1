/*const students= [
  { name:"Aman", marks:78 },
  { name:"Riya", marks:91 },
  { name:"Kabir", marks:65 }
];


let ans=students.map(function(student){
    student.name=student.name.toUpperCase();
    if(student.marks>90){
        student.marks="A";
    }
    else if(student.marks>=70 && student.marks<=89){
        student.marks="B";
    }
    else{
        student.marks="C";
    }
    return student;
    
});

console.log(ans);*/


//Question 2:Filter Expensive Products

/*const products= [
  { name:"Laptop", price:80000 },
  { name:"Mouse", price:500 },
  { name:"Monitor", price:15000 },
  { name:"Keyboard", price:1200 }
];
console.log(products.filter(product=>product.price>5000));*/


//Question 3:Find duplicate users
/*
const users= [
  { id:1, email:"a@test.com" },
  { id:2, email:"b@test.com" },
  { id:3, email:"a@test.com" },
  { id:4, email:"c@test.com" }
];
const counter={};
users.forEach((user)=>{
    if(counter[user.email]){
        counter[user.email]++;
    }
    else{
        counter[user.email]=1;
    }});
let ans=users.filter((user)=>counter[user.email]>1);
console.log(ans);*/

//Question 4:Group Students by branch
/*
const students= [
  { name:"A", branch:"CSE" },
  { name:"B", branch:"ECE" },
  { name:"C", branch:"CSE" },
  { name:"D", branch:"ME" }
];

branches={}
students.forEach((student)=>{
    if(branches[student.branch]){
        branches[student.branch].push(student.name);
    }
    else{
        branches[student.branch]=[student.name];
    }
});

console.log(branches); */

//Question 5:Flatten Orders

const users= [
  {
    name:"Aman",
    orders: ["Laptop","Mouse"]
  },
  {
    name:"Riya",
    orders: ["Keyboard"]
  }
];/*
order=[];
users.forEach((user)=>{
    for(let i=0;i<user.orders.length;i++){
        order.push((user.orders)[i]);
    }
});
console.log(order);*/
/*
console.log(users.flatMap((user)=>user.orders));*/

//Question 6:Most purchased product

const orders = [
    "Laptop",
    "Mouse",
    "Laptop",
    "Keyboard",
    "Laptop",
    "Mouse"
];

let count = {};

orders.forEach((order) => {
    if (count[order]) {
        count[order]++;
    } else {
        count[order] = 1;
    }
});

let maxc = 0;
let product = "";

for (let order in count) {
    if (count[order] > maxc) {
        maxc = count[order];
        product = order;
    }
}

console.log(count);
console.log("Most ordered product:", product);
console.log("Count:", maxc);