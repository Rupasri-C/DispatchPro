import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {

    const location = useLocation();

    const [Logindata, setFormdata] = useState({
        role: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    function handlechange(e) {
        setFormdata({
            ...Logindata,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const registerdata = location.state;

        console.log("Register data", registerdata);
        console.log("Login data", Logindata);

        if (registerdata && Logindata.email === registerdata.email && Logindata.password === registerdata.password &&
            Logindata.role === registerdata.role) {
              if (Logindata.role === "Company") {
                  navigate("/company-dashboard", {
                    state: registerdata
                });
              } else if (Logindata.role === "Vehicle Owner") {
                  navigate("/owner-dashboard", {
                    state: registerdata
                });
              }
        } else {
            alert("Invalid credentials");
        }
    };


    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">

            <h2 className="text-blue-500 text-4xl font-bold mb-8 mt-4 underline">
                Login</h2>

            <form onSubmit={handleSubmit}  className="flex flex-col gap-3 w-80 bg-white p-6 rounded-xl shadow-lg">
                <label className="font-bold text-xl">Login As</label>
                <select name="role" value={Logindata.role} onChange={handlechange}
                    required className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 text-gray-500">                
                    <option value="">Select Role</option>
                    <option value="Vehicle Owner">Vehicle Owner</option>
                    <option value="Company">Company</option>
                </select>

                <label className="font-bold text-xl">Email</label>
                <input  type="email" required placeholder="Enter your email" name="email" value={Logindata.email}
                    onChange={handlechange} className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 
                    placeholder-pink-500"/>


                <label className="font-bold text-xl">Password</label>
                <input type="password" required placeholder="Enter your password" name="password"  value={Logindata.password}
                    onChange={handlechange}  className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 
                    placeholder-pink-500"/>


                <button  type="submit"  className="bg-teal-600 text-white p-3 rounded-md hover:bg-teal-700 font-bold mt-3">
                    Login</button>
            </form>
        </div>
    );
}

export default Login;