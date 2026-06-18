const express=require("express");

const {z}=require("zod");


const app=express();

app.use(express.json());


const users=[];

const signupSchema=z.object({
    username: z.string(),
    password: z.string()
});



//Signup Route
app.post("/signup",(req,res)=>{

    //console.log("BODY:", req.body);

    const result=signupSchema.safeParse(req.body);
    //console.log("RESULT:", result);


    if(!result.success){
        return res.json({
            success:false,
            message:"Invalid Inputs"
        });
    }
    users.push(req.body);

    res.json({
        success:true,
        message:"User Created"
    });
});

app.post("/signin",(req,res)=>{
    
})


app.listen(3000,()=>{
    console.log("Server Running");
});