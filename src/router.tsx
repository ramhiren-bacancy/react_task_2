import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";


export const router = createBrowserRouter([
    {
        path:'/',
        element:<Layout/>,
        children:[
            {path:'/login',element:<Login/>},
            {
                element:<ProtectedRoute/>,
                children:[
                    {path:'dashboard',element:<Home/>}
                ]
            }
        ]
        
    }
])