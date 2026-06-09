//Question 1
/*const fs=require("fs");
let data=fs.readFileSync("users.json","utf-8");
const obj=JSON.parse(data);
k=obj.map(user=>user.email).join('\n');
fs.writeFileSync("emails.txt",k);*/



//Question 2

const fs=require("fs");
let data=fs.readFileSync("marks.json","utf-8");
const obj=JSON.parse(data);
let h=0;
let l=0;
let a=0;
let marks=[];
for(let i=0;i<obj.length;i++){
    marks[i]=obj[i].marks;}
for(let i=0;i<marks.length;i++){
    for(let j=0;j<marks.length-i-1;j++){
        if(marks[j]>marks[j-1]){
            let temp=marks[j];
            marks[j]=marks[j-1];
            marks[j-1]=temp;
        }
    }
}
h=marks[marks.length];
l=marks[0];
let sum=0;
for(let i=0;i<marks.length;i++){
    sum+=marks[i];
}
a=sum/marks.length;

let b=[h,l,a];
k=b.map(student=>student.marks).join('\n');
fs.writeFileSync("report.txt",k);

