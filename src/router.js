import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import EditProduct from "./components/EditProduct";


const router = createBrowserRouter([
  
    { path: "/", element: <ProductList/> },
    { path: "add", element: <AddProduct/> },
    { path: "edit/:id", element: <EditProduct/> }

]);

export default router;