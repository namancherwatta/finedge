import { AddNewUser, UserLogin } from "../services/userService.js";

const SignUp =async(req,res)=>{
    const {name,email,password}= req.body
    if(!name || !email || !password){
        return res.status(400).json({message:"All fields required"})
    }
    const result= await AddNewUser({name:name,email:email,password:password})
    if(result.error){
        return res.status(400).json({error:result.error})
    }
    res.status(201).json(result)
}

const Login = async(req,res)=>{
    const {email,password} = req.body
    if(!email || !password){
        return res.status(400).json({message:"All fields required"})
    }
    const result = await UserLogin({email:email,password:password})
     if(result.error){
        return res.status(400).json({result})
    }
    res.status(200).json({token:result,message:"User logged in successfully"})
}


export {SignUp,Login}