import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../components/api";

function Login() {

    const location = useLocation();

    const [Logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    function handlechange(e) {
        setLogindata({
            ...Logindata,
            [e.target.name]: e.target.value
        });
    }

   const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("1. Login button clicked");

    try {
        const response = await API.post("/api/auth/login", Logindata);

        console.log("2. Backend response:", response.data);

        if (response.data.success === true) {

            localStorage.setItem("token", response.data.token);

            const user = response.data.user;

            console.log("3. User details:", user);
            console.log("4. User role:", user.role);

            const role = user.role.trim().toLowerCase();

            alert("Login success");

            if (role === "admin") {

                navigate("/admin/dashboard");

            }
            else if (role === "owner") {

                navigate("/ownerDashboard", {
                    state: user
                });

            }
            else if (role === "company") {

                navigate("/companyDashboard", {
                    state: user
                });

            }
            else {

                console.log("Role not matching:", user.role);

            }
        }

    }
    catch (error) {

        console.log("Login error:", error);
        console.log(error.response?.data || error.message);

        alert("Login failed");

    }
};

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">

            <h2 className="text-blue-500 text-4xl font-bold mb-8 mt-4 underline">
                Login</h2>

            <form onSubmit={handleSubmit}  className="flex flex-col gap-3 w-80 bg-white p-6 rounded-xl shadow-lg">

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