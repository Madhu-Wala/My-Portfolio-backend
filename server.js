let express=require("express");
let cors=require("cors");
let {MongoClient}=require("mongodb");
const dotenv = require('dotenv');
dotenv.config();

let app=express();
app.use(express.json());
app.use(cors());

let url=process.env.MONGO_URL;
let client=new MongoClient(url);
let db=client.db("Portfolio");
let collec_skill=db.collection("Skills");
let collec_project=db.collection("Projects");

app.get("/skills",async(req,res)=>{
    collec_skill.find({}).toArray()
    .then((result)=>res.json(result))
    .catch((err)=>res.send(err));
});

app.get("/projects",(req,res)=>{
    collec_project.find({}).toArray()
    .then((result)=>res.json(result))
    .catch((err)=>res.send(err));
    
});
const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log("Server is running on port 3000");
})