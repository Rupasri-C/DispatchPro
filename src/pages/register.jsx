import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";

function Register() {

    const navigate = useNavigate();
    const {register, handleSubmit,  formState: { errors } } = useForm({
        resolver: zodResolver(registerschema)
    });

    function onSubmit1(data) {
        console.log(data);
        alert("Registration Successful!");
        navigate("/");
    }

    return (

        <div>
            <h2>DispatchPro Registration</h2>
            <form onSubmit={handleSubmit(onSubmit1)}>
                <input type="text"  placeholder="Enter your name"  {...register("name")}/>
                <p>{errors.name?.message}</p>
                <input  type="email" placeholder="Enter your email" {...register("email")}/>
                <p>{errors.email?.message}</p>
                <input  type="password"  placeholder="Enter your password"  {...register("password")}/>
                <p>{errors.password?.message}</p>
                <select {...register("role")}>
                    <option value="">Select Role</option>
                    <option value="owner">Vehicle Owner</option>
                    <option value="company">Company</option>
                </select>
                <p>{errors.role?.message}</p>
                <button type="submit">Register</button>
            </form>
        </div>

    );

}

export default Register;