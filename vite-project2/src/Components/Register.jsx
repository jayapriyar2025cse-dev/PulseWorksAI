import {useForm} from 'react-hook-form'
import {z} from "zod"
import {zodResolver} from "@hookform/resolvers/zod"
import Header from './Header'
import {Eye,EyeOff} from "lucide-react";
import { useState } from 'react';
let schema = z.object({
     name:z.string().min(4,"Min characters should be 4"),
     lastName: z.string().min(1, "Last name is required"),
     email: z.email({ error: "Invalid email" }),
     password:z.string().min(8, "Password must be atleast 8 characters")
                    .regex(/[A-Z]/,"Atleast one uppercase character")
                    .regex(/[a-z]/,"Atleast one lowercase character")
                    .regex(/[0-9]/,"Atleast one number required")
                    .regex(/[^A-Za-z0-9]/,"Atleast one special character required")
   
})
function Register()
{
    let[showPassword,setShowPassword]=useState(false);
    let{
        register,
        handleSubmit,
        formState:{errors}
    }=useForm(
        {resolver:zodResolver(schema)}
    )
    function registerUser(data){
              console.log(data)
              alert("User created successfully")
    }
    return(
        <>
        <Header/>
        <div id="register">
        <h1>Register</h1>
        <form onSubmit={handleSubmit(registerUser)}>
            <label >First Name*  </label><br/>
            <input type="text" placeholder="Enter firstname" {...register("name")}/>
            <p className="msg">{errors.name?.message}</p>
            <label>Last Name*</label><br/>
           <input
    type="text"
    placeholder="Enter lastname"
    {...register("lastName")}
/><br></br>
<p className="msg">{errors.lastName?.message}</p>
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
             <button type='submit'>Submit</button>
        </form>
        </div>
        </>
    )
}
export default Register;