import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function Register() {

    const navigate = useNavigate();
    const {register, handleSubmit,  formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    const onSubmit1 = async (data) => {
        console.log(data);
        try{
            const response= await API.post("/api/user/register",data)
            if(response.data.success===true){
                alert("Register success")
                navigate("/login",{
                    state:data
                })
            }
        }catch(error){
            console.log(error.response?.data || error.message);
         }      
    }

    return (

        <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
            <h2 className="text-blue-400 text-4xl font-bold italic mb-8 mt-4 underline"> Registration</h2>
            <form onSubmit={handleSubmit(onSubmit1,(errors) => console.log(errors))} className="flex flex-col gap-3 w-80">

                <label className ="font-bold text-2xl">Name</label>
                <input type="text"  placeholder="Enter your name" 
                    className="w-full border -gray-400 rounded-md p-3 outline-none focus:border-blue-500
                    placeholder-pink-500" {...register("name")}/>
                <p className="text-red-500 text-sm">{errors.name?.message}</p>

                <label className="font-bold text-2xl">email</label>
                <input  type="email" placeholder="Enter your email" 
                    className="w-full border -gray-400 rounded-md p-3 outline-none focus:border-blue-500
                    placeholder-pink-500"{...register("email")}/>
                <p className="text-red-500 text-sm">{errors.email?.message}</p>

                <label className="font-bold text-2xl">Password</label>
                <input type="password"  placeholder="Enter your password"
                    className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 
                    placeholder-pink-500"{...register("password")}/>
                <p className="text-red-500 text-sm">{errors.password?.message}</p>

                <label className="font-bold text-2xl">Role</label>
                <select className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 text-gray-500"
                {...register("role")}>
                    <option value="">Select Role</option>
                    <option value="Vehicle Owner">Vehicle Owner</option>
                    <option value="Company">Company</option>
                </select>
                <p className="text-red-500 text-sm">{errors.role?.message}</p>
               
                <button type="submit"className="bg-teal-600 text-white p-3 rounded-md hover:bg-teal-700">Register</button>
            </form>
        </div>

    );

}

export default Register;