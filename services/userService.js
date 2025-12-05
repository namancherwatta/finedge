import user from "../models/userModel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
async function AddNewUser(auser){
    try{
    const hashpassword= bcrypt.hashSync(auser.password,10)
    auser.password=hashpassword
    const dbUser=await user.create(auser)
    dbUser.password="XXX"
    return dbUser
    }catch(error){
        return {"error":error}     
    }
}


async function UserLogin(auser) {
    try {
        const dbUser= await user.findOne({"email":auser.email})

        if(!dbUser){
            return {"error":"User email not found"}
        }
        const res= bcrypt.compareSync(auser.password,dbUser.password)
        if(!res){
            return {"error":"Wrong password"}
        }
        const jwt_token=jwt.sign({name:dbUser.name,email:dbUser.email, id: dbUser._id},process.env.jwt_key,{expiresIn:"1hr"})
        return jwt_token 
    } catch (error) {
        return {"error": error}
    }    
}









export {AddNewUser,UserLogin}