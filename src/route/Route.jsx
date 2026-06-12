import { createBrowserRouter } from "react-router";
import Home from "../home/Home";
import Applayout from "../Applayout";
import About from "../about/About";
import Project from "../project/Project";
import Resume from "../resumey/Resume";
import Tools from "../tool/Tools";

 export var route = createBrowserRouter([
    {
        path:"/",
        element:<Applayout/>,
        children: [{
            path: "/",
            element:<Home/>,
        },
         {
            path: "/About",
            element: <About/>
         }, 
        {
            path: "/project",
            element: <Project/>
         },
        {
            path: "/resume",
            element: <Resume/>
        },{
            path: "/tools",
            element: <Tools/>
        }],
    
    }
])



