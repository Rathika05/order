import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import User from "./pages/User";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return(
    <BrowserRouter><Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/user" element={<ProtectedRoute role="user"> <User/></ProtectedRoute>}/>
      <Route path="/admin" element={<ProtectedRoute role="admin"><Admin/></ProtectedRoute>}/>
      </Routes></BrowserRouter>
  )
  
};
export default App;
