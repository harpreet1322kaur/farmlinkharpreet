require('dotenv').config();
const mongoose=require("mongoose")
const mongoURL = "mongodb+srv://hk5804181_db_user:1QDEDxzdW1i8UDxF@cluster0.vq5isa7.mongodb.net/";
mongoose.connect(mongoURL)
.then(()=>{
    console.log("Database is connected"); 
})
.catch((error)=>{
    console.log("Error while connecting database", error); 
})

