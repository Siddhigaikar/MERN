const express = require('express');
const cors = require('cors');
const { connectDB } = require('./db');
const c_router = require('./router/courseRouter');

const app=express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({extended:true}))

app.use("/",c_router);

app.listen(4000,()=>{
    console.log("running......");
    
});


