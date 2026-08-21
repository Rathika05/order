import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import './Register.css';

function Register(){
    const navigate=useNavigate();

    const [formData,setFormData] = useState({
        name:"",
        email:"",
        password:"",
        role:"user"
    });
    const [message,setMessage] = useState();
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
        });
    }
    const handleRegister=async(e)=>{
        e.preventDefault();
        try{
        const response=await fetch(`http://localhost:5000/api/users/register`,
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
            setMessage(data.message || "Registration failed");
            return;
        }
        setMessage("Registration successful");
        
        setTimeout(()=>{navigate("/login");}, 1000);
    }
    catch(error){
        console.log(error);
        setMessage("Unable to connect")
    }
    };
    
    return(
        <div className="register">
            <h2>Create Account</h2>
            <form onSubmit={handleRegister} className="form-group">
                <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
                /><br/>
                <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                /><br/>
                <input
                type="text"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                /><br/>
                <select name="role"
                value={formData.role}
                onChange={handleChange}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    </select>
                <br/>
                <button type="submit">
                    Create Account
                </button>
            </form>
            {message && <p className="error">{message}</p>}
            <p>Already have an account?</p>
            <button onClick={()=>navigate("/login")}>Login</button>
        </div>
    );
}
export default Register;