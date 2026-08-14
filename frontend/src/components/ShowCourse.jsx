import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const ShowCourse = () => {
  const [course,setCourse]=useState({})

  const {id}=useParams()
  const navigate=useNavigate()

  useEffect(()=>{

    axios.get(`http://localhost:4000/courses/${id}`)
    .then((res)=>setCourse(res.data))
    .catch((err)=>console.log(err))

  },[id])

  const handleDelete = () => {

    axios.delete(`http://localhost:4000/delete/${id}`)
      .then((res) => {
        alert(res.data.message)
        navigate('/')
      })
      .catch((err) => console.log(err))

  }


  return (
    <>
    <div
      class="container"
    >
      <div
        class="row justify-content-center align-items-center g-2"
      >
        <div class="col" key={course._id}><div class="card">
          <img class="card-img-top" src={course.thumbnail} alt="Title" />
          <div class="card-body">
            <h4 class="card-title">{course.courseName}</h4>
            <p class="card-text">Instructor: {course.instructor}</p>
            <p class="card-text">Category: {course.category}</p>
            <p class="card-text">Duration: {course.duration}</p>
            <p class="card-text">Level: {course.level}</p>

            <NavLink
              name=""
              id=""
              className="btn btn-warning me-3"
              to={`/edit/${course._id}`}
              role="button"
              >Edit</NavLink>
            
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
            >
              Delete
            </button>
            
            

          </div>
        </div>
        </div>
        
      </div>
      
    </div>
    
    </>
  )
}

export default ShowCourse
