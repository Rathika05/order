import React,{ useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './Admin.css';

function Admin(){
    const navigate=useNavigate();
    const [user,setUser]=useState(null);
    const [products,setProducts]=useState([]);
    const [orders,setOrders]=useState([]);

    const [product,setProduct]=useState({
        name:"",
        description:"",
        price:"",
        quantity:""   
    });
    useEffect(()=>{
        checkAdmin();
    },[]);
    const checkAdmin=async()=>{
        try{
            const response=await fetch(`http://localhost:5000/api/users/me`,{
                method:"GET",
                credentials:"include",
                headers:{
            "Content-Type":"application/json",
          },
          body:JSON.stringify(formData),
            });
            const data=await response.json();
            if(!response.ok || data.user.role !== "admin"){
                navigate("/login");
                return;
            }
            setUser(data.user);
            getProducts();
            getOrders();
        }catch(error){
            navigate("/login");
        }
    };
    const getProducts=async ()=>{
        try{
            const response=await fetch(`http://localhost:5000/api/products/admin`,{
                credentials:"include"
            });
            const data=await response.json();
            if(response.ok){
                setProducts(data);
            }
        }catch(error){
            console.log(error);
        }
    };
    const getOrders=async()=>{
        try {
            const response=await fetch(`http://localhost:5000/api/orders/admin`,{
                method:"GET",
                credentials:"include"
            });
            const data=await response.json();
            if(response.ok){
                setOrders(data);
            }
        } catch (error) {
            console.log(error);
        }
    }
    const handleChange=(e)=>{
        setProduct({
            ...product,
            [e.target.name] : e.target.value
        });
    }
    const [message,setMessage]=useState();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        if (!product.name || !product.details || !product.price || !product.available){
           setMessage("All fields are required.");
           return;
        }
        try{
            
                const response=await fetch(`http://localhost:5000/api/products`,{
                    method:"POST",
                    credentials:"include",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify({
                        name:product.name,
                        description:product.description,
                        price:Number(product.price),
                        quantity:Number(product.quantity)
                    }),
                }
                );
                const data=await response.json();
                if (response.ok){
                    alert("Product added");
                    setProduct({
                        name:"",
                        description:"",
                        price:"",
                        quantity:""
                    });
                    getProducts();
                }else{
                    alert(data.message || "Failed to add");
                }
                }catch(error){
                console.log(error)
            }
        };

    const handleDelete=async(id)=>{
        if(!window.confirm("Delete this product?")){
            return;
        }
        try{
            const response=await fetch(`http://localhost:5000/api/products/${id}`,{
                method:"DELETE",
                credentials:"include"
            });
            if(response.ok){
                getProducts();
            }
    }
        catch(error){
                console.log(error);
            }
        };

        const handleLogout=async()=>{
            await fetch("http://localhost:5000/api/users/logout",
                {method:"POST",
                    credentials:"include"
                }
            );
            navigate("/login");
        }

         const handleCancel=()=>{
        setEditId(null);
        setProduct({
        productname:"",
        details:"",
        price:"",
        available:""
    });
    }
    return(
        <div className="admin-page">
            <h2>Product Management</h2>
            <button onClick={handleLogout}>Logout</button>
            <form onSubmit={handleSubmit} className="form-group">
            <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Product Name"/><br/>
            <input
            type="text"
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Description"/><br/>
            <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Price"/><br/>
            <input
            type="number"
            name="quantity"
            min="20"
            value={product.quantity}
            onChange={handleChange}
            placeholder="Quantity"/><br/>
            <button type="submit">{editId ? "Update Product" : "Add Product"}</button>
            {editId && ( <button type="button" onClick={handleCancel}>Cancel</button>)}
            </form>
            {message && <p className="error">{message}</p>}
        <h2>Product List</h2>
        {products.length === 0 ? (<p>No product available</p>) : (
            <table className="table">
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Details</th>
                    <th>Price</th>
                    <th>Availability</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {products?.map((item)=>(
                    <tr key={item._id}>
                        <td>{item.productname}</td>
                        <td>{item.details}</td>
                        <td>{item.price}</td>
                        <td>{item.available}</td>
                        <td><button onClick={()=>{handleEdit(item)}}>Edit</button>
                  <button onClick={()=>{handleDelete(item._id)}}>Delete</button></td>
                    </tr>
                ))}
            </tbody>
            </table>
        )}
            <h2>Orders</h2>
            {orders.length ===0 ? (<p>No orders</p>):(
                <table>
                    <thead><tr>
                        <th>Customer</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Date</th></tr></thead>
                    <body>
                        {orders.map((order)=>(
                            <tr key={order._id}>
                                <td>{order.customer?.name}</td>
                                <td>{order.product?.name}</td>
                                <td>{order.quantity}</td>
                                <td>{order.amount}</td>
                                <td>{order.status}</td>
                                <td>{new Date(order.createdAt).toLocaleString()}</td>
                            </tr>

                        ))}
                    </body>
                </table>
            )}
        </div>
    )}

export default Admin;