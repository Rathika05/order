import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function User(){
    const navigate = useNavigate();
    const [user,setUser]=useState(null);
    const [orders,setOrders]=useState([]);
    const [products,setProducts]=useState([]);
    useEffect(()=>{
        checkUser();
    },[]);
    const checkUser=async()=>{
        try{
            const response=await fetch(`http://localhost:5000/api/users/me`,{
                method:"GET",
                credentials:"include"});
                const data=await response.json();
                if(!response.ok || data.user.role !== "user"){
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
    const getProducts=async()=>{
        try {
            const response=await fetch(`http://localhost:5000/api/products`,{
                credentials:"include"
            });
            const data=await response.json();
            if (response.ok){
                setProducts(data);
            }
        } catch (error) {
            console.log(error);
        }
    };
    const getOrders=async()=>{
        try{
            const response=await fetch(`http://localhost:5000/api/orders/my-orders`,
                {
                    credentials:"include"
                }
            );
            const data=await response.json();
            if (response.ok){
                setOrders(data);
        }
    }catch(error){
        console.log(error);
    }
}
    const handleOrder=async(product)=>{
        if(product.quantity<=0){
            alert("Product is out of stock");
            return;
        }
        const value=prompt(`Enter quantity for ${product.productname}`);
        if(!value){
            return;
        }
        const quantity=Number(value);
        if (isNaN(quantity) || quantity <=0){
            alert("Enter a valid quantity");
            return;

        }
        if(quantity > product.quantity){
            alert(`Only ${product.quantity} items available`);
            return;
    }
    try{
        const response=await fetch(`http://localhost:5000/api/order`,
            {
                method:"POST",
                credentials:"include",
            headers:{
                "Content-Type":"application/josn"
            },
            body:JSON.stringify({
                product:product._id,
                quantity:quantity,
            }),
        }
        );const data =await response.json();
        if(response.ok){
            alert("Order placed succesfully");
            getProducts();
            getOrders();
        }else{
            alert(data.message || "Order failed");

        }
    }catch(error){
        console.log(error);

    }
}
   const handleLogot=async()=>{
    await fetch(`http://localhost:5000/api/users/logout`,
        {method:"POST",
            credentials:"include"
        }
    );
    navigate("/login");
   }
    return(
        <div className="user-page">
            <h2>Available Products</h2>
            <button onClick={handleLogot}>Logout</button>
            {products.length === 0 ? (<p>No product available</p>):(
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Available</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product)=>{
                            <tr key={product._id}>
                                <td>{product.name}</td>
                                <td>{product.description}</td>
                                <td>{product.price}</td>
                                <td>{product.quantity}</td>
                                <td>{product.quantity>0? (<button onClick={()=>handleOrder(product)}>Order</button>):(
                                    <button disabled>Out of stock</button>)}</td>
                            </tr>
                        })}
                    </tbody>
                </table>
            )}
            <h2>My order</h2>
            {orders.length === 0 ? ( <p> No order</p>) : (
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Order Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order)=>(
                            <tr key={order._id}>
                                <td>{order.product?.name}</td>
                                <td>{order.quantity}</td>
                                <td>{order.amount}</td>
                                <td>{order.status}</td>
                                <td>{new Date(order.createdAt).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            </div>
    )}

export default User;