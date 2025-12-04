import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config()
const authCheck=(req,res,next)=>{
   
    const token = req.headers.authorization
    if(!token || token.split(" ")[0] != "Bearer"){
        return res.status(401).json({ message: "Invalid token format" });
    }

    const verified_jwt= jwt.verify(token.split(" ")[1],process.env.JWT_KEY)
    if(verified_jwt){
        req.user = verified_jwt
        next()
    }else{
        return res.status(401).json({message: "Invalid token"})
    }
}

export {authCheck}