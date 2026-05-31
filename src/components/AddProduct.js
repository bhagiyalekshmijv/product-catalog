import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function AddProduct() {
    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        quantity: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("https://worksheet-catalogue.mashupstack.com/products",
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
        <h2>Add Product</h2>
                    
                  <form onSubmit={handleSubmit}>
                    
                    <input  
                    className="form-control mb-2" 
                    name="name" 
                    placeholder="Product Name"
                    onChange={handleChange}
                    />
                    
                    <input 
                    className="form-control mb-2" 
                    name="price"
                    placeholder="Price"
                    onChange={handleChange}
                    />
                
                    <input 
                    className="form-control mb-2" 
                    name="category" 
                    placeholder="Category"
                    onChange={handleChange}
                    />
                    
                    <input 
                    className="form-control mt-2" 
                    name="quantity" 
                    placeholder="Quantity"
                    onChange={handleChange}
                    />

                    <button className="btn btn-success">Save Product</button>       
            </form>
        
    </div>
    </>
    );
}

export default AddProduct;