import Header from "./Header";
import { useForm } from "react-hook-form";
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod"
import { useState } from "react";
import {Eye,EyeOff} from "lucide-react";
let schema = z.object({
    email:z.email({error:"Invalid email"}),
    password:z.string().min(8, "Password must be atleast 8 characters")
                    .regex(/[A-Z]/,"Atleast one uppercase character")
                    .regex(/[a-z]/,"Atleast one lowercase character")
                    .regex(/[0-9]/,"Atleast one number required")
                    .regex(/[^A-Za-z0-9]/,"Atleast one special character required")
   
})
function Login(){
    let[showPassword,setShowPassword]=useState(false);
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm(
        {
            resolver:zodResolver(schema)
        }
    )
    function loginUser(data){
        console.log(data);
        alert("Login successful!");
    }
    return(
        <>
        <Header/>
        <div className="forgot-box">
          <h1>Login</h1>
          <h2 className="login">Enter your login credentials</h2>
          <form onSubmit={handleSubmit(loginUser)}>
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
            <p className="msg">{errors.password?.message}</p> 
            <p className="forgot"><a href="/forgot-password">Forgot Password?</a></p><br/>
             <button type='submit'>Login</button>
             <p className="createacc">Not registered ?<a className="reglink" href="/register">  Create an account</a></p>
        </form>
        </div>
        </>
    )
}
export default Login;