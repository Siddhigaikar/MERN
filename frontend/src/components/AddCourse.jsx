import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AddCourse = () => {
  const[course,setCourse]=useState({id:'',courseName:'',instructor:'',category:'',duration:'',level:'',thumbnail:''})

  const navigate=useNavigate()

  const handleSubmit=(e)=>{
    e.preventDefault()

    axios.post('http://localhost:4000/add',course)
    .then((res)=>{
      alert(res.data.message)
      navigate('/')
    })
    .catch((err)=>console.log(err))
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
            <h4 class="card-title">Add Course</h4>
            <form onSubmit={handleSubmit}>
              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
                  placeholder=""
                  onChange={(e)=>setCourse({...course,id:e.target.value})}
                />
                <label for="formId1">Id</label>
              </div>

              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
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
                  placeholder=""
                  onChange={(e)=>setCourse({...course,instructor:e.target.value})}
                />
                <label for="formId1">Instructor</label>
              </div>

              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  name="formId1"
                  id="formId1"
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
                  placeholder=""
                  onChange={(e)=>setCourse({...course,duration:e.target.value})}
                />
                <label for="formId1">Duration</label>
              </div>

              <div className="form-floating mb-3">
                <select
                  className="form-select"
                  name="level"
                  id="level"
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
                class="btn btn-primary"
              >
                Add Course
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

export default AddCourse
