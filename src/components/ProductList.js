import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function ProductList() {
    const [products, setProducts]=useState([]);
    const [search, setSearch]=useState("");

    function fetchProducts(){
        axios.get("https://worksheet-catalogue.mashupstack.com/products")
             .then(response=>{
               setProducts(response.data)
            })
             .catch(error => {
               console.log(error);
            });

    };
    useEffect(()=>{
        fetchProducts()
    },[]);

    function deleteProduct(id) {
        axios.delete("https://worksheet-catalogue.mashupstack.com/products/"+id)
        .then(response=>{
            alert(response.data.message)
            
        })
        .catch(error => {
               console.log(error);
            });
        };

        const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );
        
    return (
        <>
        <Navbar />
        <div className="container mt-4">
           <h2>Product List</h2>

        <input type="text" className="form-contol mb-3" placeholder="Search Product" value={search} onChange={(e) => setSearch(e.target.value)} />

        <table className="table table-bordered">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {filteredProducts.map((product) => (
                    <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td>{product.category}</td>
                        <td>{product.quantity}</td>
                        <td>
                            <Link to={"/edit/"+product.id} className="btn btn-primary me-2">Edit</Link>

                            <button className="btn btn-danger" onClick={() => deleteProduct(product.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    </>
    );
}

export default ProductList;