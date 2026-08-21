import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css';

function Login(){
    const navigate = useNavigate();
    const [formData,setFormData]=useState({
        email:"",
        password:""
    });
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
        });
    }
    const [message,setMessage]=useState();
    const handleLogin=async(e)=>{
        e.preventDefault();
    try{
        const response=await fetch(`http://localhost:5000/api/users/login`,
      {
          method:"POST",
          credentials:"include",
          headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify(formData),
        });
        const data = await response.json();
        if (!response.ok){
            setMessage(data.message || "Login failed");
            return;
        }
        if(data.role==="admin"){
            navigate("/admin");
        }
        else if(data.role==="user"){
            navigate("/user");
        }else{
            console.log("Error")
        }
    }
    catch(error){
        console.log(error);
        setMessage("Unable to connect")
    }
};
    return (
        <div className="login-page">
            <h1>Login</h1>
            <form onSubmit={handleLogin} className="form-group">
                <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"/>
                <br/>
                <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"/>
                <br/>
                {/* <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Enter role"/>
                <br/> */}
                <button type="submit">Login</button>
            </form>
            {message && <p className="error">{message}</p>}
            <br/>
                <p>Don't have an account</p>
                <button onClick={()=>navigate("/register")}>Create New Account</button>
         
        </div>
    )

}
export default Login;