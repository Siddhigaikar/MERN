import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditCourse = () => {
  const [course,setCourse]=useState({

  })
  const {id}=useParams()

  const navigate=useNavigate()

  useEffect(()=>{

    axios.get(`http://localhost:4000/courses/${id}`)
    .then((res)=>setCourse(res.data))
    .catch((err)=>console.log(err))

  },[id])

 

  const handleSubmit = (e) => {

    e.preventDefault()

    axios.put(`http://localhost:4000/edit/${id}`, course)
      .then((res) => {
        alert(res.data.message)
        navigate(`/courses/${id}`)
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
        <div class="col"><div class="card">
          
          <div class="card-body">
            <h4 class="card-title">Edit Course</h4>
            <form onSubmit={handleSubmit}>
              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
                  value={course.courseName}
                  placeholder=""
                  onChange={(e)=>setCourse({...course,courseName:e.target.value})}

                />
                <label for="formId1">Course Name</label>
              </div>

              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
                  value={course.instructor}
                  placeholder=""
                  onChange={(e)=>setCourse({...course,instructor:e.target.value})}

                />
                <label for="formId1">Instructor Name</label>
              </div>


              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
                  value={course.category}
                  placeholder=""
                  onChange={(e)=>setCourse({...course,category:e.target.value})}

                />
                <label for="formId1">Category</label>
              </div>

              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
                  value={course.duration}
                  placeholder=""
                  onChange={(e)=>setCourse({...course,duration:e.target.value})}

                />
                <label for="formId1">Duration</label>
              </div>

              <div className="form-floating mb-3">

                  <select
                    className="form-select"
                    id="level"
                    value={course.level}
                    onChange={(e)=>setCourse({...course,level:e.target.value})}
                  >

                    <option value="">
                      Select Level
                    </option>

                    <option value="Beginner">
                      Beginner
                    </option>

                    <option value="Intermediate">
                      Intermediate
                    </option>

                    <option value="Advanced">
                      Advanced
                    </option>

                  </select>

                  <label htmlFor="level">
                    Level
                  </label>

                </div>

                <div className="mb-3">

                <label className="form-label">
                  Course Thumbnail
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e)=>{

                    const file=e.target.files[0]

                    const reader=new FileReader()

                    reader.onloadend=()=>{
                      setCourse({
                        ...course,
                        thumbnail:reader.result
                      })
                    }

                    if(file){
                      reader.readAsDataURL(file)
                    }

                  }}
                />

              </div>

              <button
                type="submit"
                class="btn btn-warning"
              >
                Save Changes
              </button>
              


            </form>
          </div>
        </div>
        </div>
        
      </div>
      
    </div>
    
    </>
  )
}

export default EditCourse
