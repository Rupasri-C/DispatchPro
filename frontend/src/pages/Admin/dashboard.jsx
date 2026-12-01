import { useState } from "react";
import { useLocation} from "react-router-dom";
import { useEffect } from "react";

function AdminDashboard (){
    const location=useLocation();
    const[userdata, setuserdata]=useState("");

    const checkendpoint=async()=>{
        const response=await API.get("/api/get");
        console.log(response.message);
    }

    useEffect(()=>{
        setuserdata(location.state);
        console.log(userdata);
    },)
    return (
        <div>
            <button onClick={setUserdata}>Button</button>
            </div>
    );
}

export default AdminDashboard;
