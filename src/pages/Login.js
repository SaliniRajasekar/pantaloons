import React, { useState } from 'react'

const Login = () => {
  const [formdata, setFormData] = useState({
  username:"",
  email:"",
  password:""
  })

  const[error, setError] = useState({})

  const validate = () => {
    const newError = {}

    if(!formdata.username) newError.username = "Enter your username"

    if(!formdata.email) newError.email = "Enter your email"

    else if(!/\S+@\S+\.\S/.test(formdata.email)) newError.email ="enter valid email"

    if(!formdata.password) newError.password = "enter password"

    else if(formdata.password.length < 6) newError.password = "password should be atleast 6 char"

    else if(!/[A-Z]/.test(formdata.password )) newError.password = "password should be atleast 1 uppercase"

    return newError
  }

  const handleChange = (event) =>{
    const{name, value} = event.target

    setFormData({
      ...formdata,

      [name]: value
    })
  }

  const handleSubmit = (event) =>{
    event.preventDefault()

    const validation = validate()

    if(Object.keys(validation).length === 0){
      console.log(formdata)

      setFormData({
        username:"",
        email:"",
        password:""
      })
      setError({})
    }
    else{
      setError(validation)
    }
  }
  return (

    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div className="login text-center p-4 border rounded-4 shadow bg-white" style={{ width: "350px" }}>
      <h2 className="mb-4 text-info">Login</h2>

      <div className="mb-3 text-start">
        <label className="form-label">Name</label>
        <input type="text" className="form-control" placeholder="Enter your name" name='username' value={formdata.username} onChange={handleChange}/>
        {error.username  && <p style={{color:"red"}}>{error.username}</p>}
      </div>

      <div className="mb-3 text-start">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" placeholder="Email address" name='email' value={formdata.email} onChange={handleChange}/>
        {error.email  && <p style={{color:"red"}}>{error.email}</p>}

      </div>

      <div className="mb-4 text-start">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" placeholder="Password" name='password' value={formdata.password} onChange={handleChange}/>
        {error.password  && <p style={{color:"red"}}>{error.password}</p>}
      </div>

      <button className="btn btn-info w-70" onClick={handleSubmit}>Login</button>
    </div>
  </div>
  )
}

export default Login
