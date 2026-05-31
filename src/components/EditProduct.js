import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function EditProduct() {
    const {id} = useParams();

    const [product, setProduct] = useState({
            name: "",
            price: "",
            category: "",
            quantity: ""
        });

    let navigate = useNavigate();

    useEffect(()=>{
        axios.get("https://worksheet-catalogue.mashupstack.com/products/"+id)
             .then(response=>{
            setProduct(response.data);
        })
             .catch(error => {
               console.log(error);
        });
    },[id]);

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put("https://worksheet-catalogue.mashupstack.com/products/"+id,
            product
        )
        .then(()=>{
            navigate('/');
        })
        .catch(error => {
               console.log(error);
        });
    };
    return (
        <>
        <Navbar />
    <div className="container mt-4">
        <h2>Edit Product</h2>
                    
                  <form onSubmit={handleSubmit}>
        
                    <input  
                    className="form-control mb-2" 
                    name="name"
                    value={product.name} 
                    onChange={handleChange}
                    />
                    
                    <input 
                    className="form-control mb-2"
                    name="price" 
                    value={product.price} 
                    onChange={handleChange}
                    />
                    
                    <input 
                    className="form-control mb-2" 
                    name="category"
                    value={product.category} 
                    onChange={handleChange}
                    />
                    
                    <input 
                    className="form-control mb-2" 
                    name="quantity"
                    value={product.quantity} 
                    onChange={handleChange}
                    />

                    <button className="btn btn-primary">Update Product</button>       
            </form>    
    </div>
    </>
    );
}

export default EditProduct;