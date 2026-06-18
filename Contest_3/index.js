/*const fs=require("fs");
fs.readFile("users.json","utf-8",(err,data)=>{
    if(err){
        console.log("File not found");
        return;
    }
    let usersArray=JSON.parse(data);
    let k=usersArray.map(user=>user.email).join('\n');
    fs.writeFile("emails.txt",k,(err)=>{
        console.log("Completed");
    })
})*/


/*const fs=require("fs");
fs.readFile("marks.json","utf-8",(err,data)=>{
    if(err){
        console.log("File not Found!!");
        return;
    }
    let highest=0;
    let lowest=100;
    let average=0;
    let object=JSON.parse(data);
    let k=object.map(student=>student.marks);
    for(let i=0;i<k.length;i++){
        if(k[i]>highest){
        highest=k[i];}
    }
    for(let i=0;i<k.length;i++){
        if(k[i]<lowest){
            lowest=k[i];
        }
    }
    let sum=0
    for(let i=0;i<k.length;i++){
        sum+=k[i];
    }
    average=sum/k.length;
    let result=`
    Highest:${highest}
    Lowest:${lowest}
    Average:${average}
    `;
    fs.writeFile("report.txt",result,(err)=>{
        console.log("Completed");
    })
    

})*/

//notification Service Simulator

/*const fs=require("fs");
fs.readFile("events.txt","utf-8",(err,data)=>{
    if(err){
        console.log("File Not Found");
    }
    let result={};
    let events=data.trim().split("\n");
    for(let event of events){
        result[event]=(result[event]||0)+1;
    }
    let ans="";
    for(let key in result){
        ans+=`${key}:${result[key]}\n`;
    }
    fs.writeFile("analytics.txt",ans,(err)=>{
        console.log("Written Successfully");
    })
    
    

})*/

//Sequential File Processor
/*const fs=require("fs");
fs.readFile("message.txt","utf-8",(err,data)=>{
    if(err){
        console.log("File doesnot exist");
    }
    let data1=data.toUpperCase();
    fs.writeFile("uppercase.txt",data1,(err)=>{
        console.log("Completed!!");
    })
    let word=data1.trim().split(" ");
    let cnt=0;
    for (let w of word){
        cnt+=1;
    }
    let string=`
    Total Words:${cnt}`;
    fs.writeFile("summary.txt",string,(err)=>{
        console.log("Completed!!!");
    })
})*/

//User report generator

const fs=require("fs");
fs.readFile("student.json","utf-8",(err,data)=>{
    if(err){
        console.log("File Not Found");
    }
    let students=JSON.parse(data);
    let result="";
    fs.readFile("mark.json")
})
