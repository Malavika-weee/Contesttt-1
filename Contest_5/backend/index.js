const express=require("express");

const {z}=require("zod");

const app=express();

app.use(express.json());

const db=require("./db");  //Now server can access db.users,db.movies

app.get('/',(req,res)=>{
    res.json({
        message:"Movie backend is working"
    });
});

const signupSchema = z.object({
    username: z.string(),
    password: z.string(),
    email: z.string().email()
});

app.post('/signup',(req,res)=>{
    //Validate Data
    const result=signupSchema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({
            success: false,
            message: "Invalid input"
        });
    }

    //Check duplicate email

    const existingUser=db.users.find(user=>user.email===req.body.email);

    if(existingUser){
        return res.status(400).json({
            success:false,
            message:"Email already exists"

        });
    }
    //Create User
    const newUser={
        id:db.users.length+1,
        username:req.body.username,
        password:req.body.password,
        email:req.body.email,
        token:null,
        bookings:[]
    };

    db.users.push(newUser);
    return res.status(201).json({
        success:true,
        message:"User created successfully",
        userId:newUser.id
    });

});


const signinSchema=z.object({
    username: z.string(),
    password: z.string()
});

function getUserFromToken(token){
    return db.users.find(user=>user.token===token);
}

app.post('/signin',(req,res)=>{
    const result=signinSchema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({
            success: false,
            message: "Invalid data"
        });
    }
    //Search user inside db.users
    const user=db.users.find(u=>u.username===req.body.username && u.password===req.body.password);
    //check user exists
    if(!user){
        return res.status(401).json({
            success: false,
            message: "Invalid username or password"
        });
    }

    const token=Math.random().toString();
    user.token=token;

    return res.status(200).json({
        success:true,
        message:"Signin Successful",
        token
    });


});


app.get("/movies",(req,res)=>{
    res.json({
        success:true,
        movies:db.movies
    });
});








app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});