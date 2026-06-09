//Question 1:Sum all transactions per user

/*let input=[
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
];

let output={}
let TotalAmountA=0;
let TotalAmountB=0;

for(let i=0;i<input.length;i++){
    if(input[i].user=="A"){
        TotalAmountA+=input[i].amount;
    }
    else{
        TotalAmountB+=input[i].amount
    }
}
output["A"]=TotalAmountA;
output["B"]=TotalAmountB;
console.log(output);*/

// Question2:Transform API response to object

/*input=[
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

output={}

for(let i=0;i<input.length;i++){
    const id=Number(input[i].id);
    output[id]=input[i].name;
}
console.log(output);*/

//Question 3:Remove falsy values from object

/*let input={ a: 0, b: null, c: "hello", d: undefined, e: 5 };
const keys=Object.keys(input);
for(let i=0;i<keys.length;i++){
    if(input[keys[i]]==0 || input[keys[i]]==null || input[keys[i]]==undefined){
        delete(input[keys[i]]);   }
}
console.log(input);*/

//Question 4:Check permission for roles

/*let roles={ admin:["read","write"], user:["read"], staff: ["write"]};
let checkRole="user";
let action="write";
if(roles[checkRole]==action){
    console.log("true");
}
else{
    console.log("false");
}*/

//Question 5:Transform array of orders into revenue per category
/*let input=[
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }
];

let output={};
for(let i=0;i<input.length;i++){
    category=input[i].category;
    output[category]=input[i].price;
    

}
console.log(output);*/

//Question 6:Remove duplicate objects by id

let input=[
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" }
];

output=[]

function count(array,object){
    let c=0
    for(let i=0;i<array.length;i++){
        if(array[i]==object){
            c+=1;
        }
    }
    return c;
}

for(let i=0;i<input.length;i++){
    if(count(output,input[i])==0){
        output[i]=input[i];
    }
}
console.log(output);



