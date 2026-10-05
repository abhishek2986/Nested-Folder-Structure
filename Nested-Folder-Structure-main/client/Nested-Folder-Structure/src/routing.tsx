//routing 

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./dashboard";
import Userpage from "./Userpage";
import { RolePagePermission } from "./Rolepage";
import ResponsiveDemo from "./DashboardLayout";

const routes =createBrowserRouter([
    {
        path:"/",
        element:<Dashboard/>,
        children:[
            {
path:"/",
element:<ResponsiveDemo/>
            },{
        path:"/user",
        element:<Userpage/>
    },
    {
        path:"/roles",
        element: <RolePagePermission/>
    },                                                                                                                                                                                                                                                                                                                                                 
        ]
    },
    
  
])

export const Routing=()=>{
    return (
        <RouterProvider router={routes}/>
    )
}