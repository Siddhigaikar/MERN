const express = require('express');
const { addCourse, displayData, displayCourse, editCourse, deleteCourse } = require('../controller/courseController');

const c_router=express.Router();

c_router.post("/add",addCourse);

c_router.get("/courses",displayData);

c_router.get("/courses/:id",displayCourse);

c_router.put("/edit/:id",editCourse);

c_router.delete("/delete/:id",deleteCourse);

module.exports=c_router;

