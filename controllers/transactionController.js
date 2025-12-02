import { getTransaction,addTransaction,updateTrasaction,deleteTransaction, getAllTransaction } from "../services/transactionService.js";

const newTransaction=async(req,res)=>{
    const {user,amount,type,category,date}=req.body
    if(!user || !amount || !type){
        return res.status(400).json({message:"All fields required"})
    }

    const result = await addTransaction(req.body)
    if(result.error){
        return res.status(400).json({error:result.error})
    }
    res.status(201).json(result)
}

const getaTransaction =async(req,res)=>{
    const {id} = req.params
    if(!id){
        return res.status(400).json({message:"All fields required"})
    }
    const result =await getTransaction(id)
    if(result.error){
        return res.status(400).json({error:result.error})
    }
    res.status(200).json(result)
}

const getallTransaction =async(req,res)=>{
     //console.log("Hi from controller")
    const result =await getAllTransaction()
    if(result.error){
        return res.status(400).json({error:result.error})
    }
    res.status(200).json(result)
}


const changeTransaction = async(req,res)=>{
    const {id} =req.params
    if(!id){
        return res.status(400).json({message:"All fields required"})
    }
    let updates={}
    for (const key in req.body) {
            if (key !== "_id" && req.body[key] !== undefined) {
                updates[key] = req.body[key];
            }
        }
    
    const result = await updateTrasaction(id,updates)
     if(result.error){
        return res.status(400).json({error:result.error})
    }
    res.status(200).json(result)
}

const removeTransaction =async(req,res)=>{
    const {id} = req.params
    if(!id){
        return res.status(400).json({message:"All fields required"})
    }
    const result =await deleteTransaction(id)
    if(result.error){
        return res.status(400).json({error:result.error})
    }
    res.status(200).json({message:`${result.Transactionid} Transaction ID removed`})
}

export {newTransaction,removeTransaction,getaTransaction,changeTransaction,getallTransaction}