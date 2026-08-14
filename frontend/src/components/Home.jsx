import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Home = () => {
  const [courses,setCourses]=useState([])
  const navigate=useNavigate()

  useEffect(()=>{

    axios.get('http://localhost:4000/courses')
    .then((res)=>setCourses(res.data))
    .catch((err)=>console.log(err))

  },[])


  
  return (
    <>
    <div
      className="container"
    >
      <div
        className="row justify-content-center align-items-center g-2"
      >
        {courses.map((course)=>(<div className="col" ><div className="card">
          <img className="card-img-top" src={course.thumbnail} alt="Title" />
          <div className="card-body">
            <h4 className="card-title">{course.courseName}</h4>
            <p className="card-text"> Instructor: {course.instructor}</p>
            <p className="card-text"> Category: {course.category}</p>
            <p className="card-text"> Duration: {course.duration}</p>
            <p className="card-text"> Level: {course.level}</p>
            
            <NavLink
              name=""
              id=""
              className="btn btn-primary"
              to={`/courses/${course._id}`}
              role="button"
              >Read More</NavLink>
            
            


          </div>
        </div>
        </div>))}
        
      </div>
      
    </div>
    
    
    </>
  )
}

export default Home
