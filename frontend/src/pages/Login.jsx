import {useState} from "react"
import { useNavigate } from "react-router-dom"
import "./Login.css"
function Login(){
    const navigate = useNavigate()
   const[email, setEmail]= useState("")
   const[password, setPassword]= useState("")
   const[error, setError]= useState("")
   const[success, setSuccess]= useState("")

const handleLogin= async (e)=>{
    e.preventDefault()

try{
    const res= await fetch("http://localhost:8000/api/user/login",{
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({email,password})
    })

    const data = await res.json()

    if(res.ok){
        setSuccess("Login thành công!")
        setError("")
        localStorage.setItem("token",data.token)
        navigate('/')
    }else{
        setError(data.message || "failed")
        setSuccess("")
    }

}catch(error){
    setError(error.message)
}
}

return(
    <div className="form-Login">
        <form onSubmit={handleLogin}>
        <input 
        className="form"
        type="text"
        placeholder="email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />
        <input 
        className="form"
        type="password"
        placeholder="password"
        value={password}
        onChange={(e)=> setPassword(e.target.value)}
        />
        <button type="submit"> submit</button>

        {success && <p style={{color:"green"}}>{success}</p>}
        {error && <p style={{color:"red"}}>{error}</p>}
        </form>
    </div>
)
}
export default Login;