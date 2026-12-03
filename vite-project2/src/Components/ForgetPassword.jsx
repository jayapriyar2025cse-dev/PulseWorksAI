import { useForm } from "react-hook-form";
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Eye,EarOff } from "lucide-react";
let schema = z.object({
    email: z.email({ error: "Invalid email" }),

    password: z.string()
        .min(8, "Minimum 8 characters required")
        .regex(/[A-Z]/, "At least one uppercase letter required")
        .regex(/[a-z]/, "At least one lowercase letter required")
        .regex(/[0-9]/, "At least one number required")
        .regex(/[^A-Za-z0-9]/, "At least one special character required")
})
function ForgetPassword(){
    let[showPassword,setShowPassword]=useState(false);
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm({
        resolver:zodResolver(schema)
    })
    function ForgetPasswordUser(data)
    {
        console.log(data)
        alert("Password reset successfully!")
    }
    return (
        <>
         <h2 className="titleforgetpass">Forgot Password</h2>
        <div id="forgetPass">
         <h3 id="titleforget">Forgot Password</h3>
        <h3 id="titleforgetpass">Enter your registered email address</h3>
         <form onSubmit={handleSubmit(ForgetPasswordUser)}>
         <label>email*</label><br/>
            <input type ="email" placeholder="enter email" {...register("email")}/>
            <p className="msg">{errors.email?.message}</p>
            <label>Password* </label><br/>
            <div className="password-container">
    <input
        type={showPassword ? "text" : "password"}
        placeholder="enter password"
        {...register("password")}
    />

    <button
        type="button"
        className="password-eye"
        onClick={() => setShowPassword(!showPassword)}
    >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    </button>
</div><br/>
            <p className ="msg">{errors.password?.message}</p> 
             <button type='submit'>Reset Password</button>
         </form>
         </div>
        </>
    )
}
export default ForgetPassword;