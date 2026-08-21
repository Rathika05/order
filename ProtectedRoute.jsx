import {useEffect,useState} from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({children,role}){
    const [loading,setLoading] = useState(true);
    const [authorized,setAuthorized] = useState(false);
    useEffect(()=>{
        const checkAuth=async()=>{
            try{
                const response=await fetch("http://localhost:5000/api/users/me",{
                    method:"GET",
                    credentials:"include",
                });
                const data=await response.json();
                if(response.ok && data.user?.role === role){
                    setAuthorized(true);
                }else{
                    setAuthorized(false);
                }
            }catch(error){
                setAuthorized(false);
            }
        };
        checkAuth();
    },[role]);
    if(loading){
        return <p>Loading...</p>;
    }
    if(!authorized){
        return <Navigate to="/login" replace/>;
    }
    return children;
}
export default ProtectedRoute;
