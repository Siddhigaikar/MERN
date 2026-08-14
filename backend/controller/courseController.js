const courseModel = require("../model/courseModel");

const addCourse=async(req,resp)=>{
    try {
        const {id,courseName,instructor,category,duration,level,thumbnail}=req.body
        await courseModel.create({id,courseName,instructor,category,duration,level,thumbnail})
        resp.json({message:"Course added succesfully...."})
    } catch (error) {
        console.log(error);
        
    }
}

const displayData=async(req,resp)=>{
    try {
        const data= await courseModel.find()
        resp.json(data)
    } catch (error) {
        console.log(error);
        
    }

}

const displayCourse=async(req,resp)=>{
    try {
        const data= await courseModel.findById(req.params.id)
        resp.json(data)
    } catch (error) {
        console.log(error);
        
    }
}


const editCourse=async(req,resp)=>{
    try {
        const {id,courseName,instructor,category,duration,level,thumbnail}=req.body
        await courseModel.findByIdAndUpdate(req.params.id,{id,courseName,instructor,category,duration,level,thumbnail})
        resp.json({message:"Course edited succesfully...."})
    } catch (error) {
        console.log(error);
        
    }
}

const deleteCourse=async(req,resp)=>{
    try {
        await courseModel.findByIdAndDelete(req.params.id)
        resp.json({message:"Course deleted succesfully....."})
    } catch (error) {
        console.log(error);
        
    }
}

module.exports={addCourse,displayData,displayCourse,editCourse,deleteCourse}