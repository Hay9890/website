import { useState } from "react";
import './Register.css'
import { useNavigate } from "react-router-dom";
function Register(){
const navigate= useNavigate();
 const[username,setUsename]=useState("")
 const[email,setEmail]=useState("")
 const[password,setPassword]= useState("")
 const[error,setError]= useState("")
 

const handleRegister = async(e)=>{
    e.preventDefault()

try{
  const res= await fetch("http://localhost:8000/api/user/register",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify({username, email, password})
  })
  const data = await res.json()
  if(res.ok){
    console.log("register successfully")
    navigate('/login')
  }else{
    setError(data.message)
  }
}catch(error){
    setError( error.message)
}
}
return(
    <div className="form-register">
        <form onSubmit={handleRegister}>
        <input
        type="text"
        className="form-u"
        value={username}
        placeholder="username"
        onChange={(e)=>setUsename(e.target.value)}
         />
         <input
         type="text"
         className="form-u"
         value={email}
         placeholder="email"
         onChange={(e)=>setEmail(e.target.value)}
         />
         <input
         type="password"
         className="form-u"
         value={password}
         placeholder="password"
         onChange={(e)=>setPassword(e.target.value)}
         />
         <button type="submit">register</button>
        </form>
    </div>
)
}
export default Register;