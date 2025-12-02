import transaction from "../models/transactionModel.js";

async function addTransaction(atransact){
    try {
       const dbtransact=await transaction.create(atransact)
       return {Transactionid:dbtransact._id,Amount:dbtransact.amount,Type:dbtransact.type} 
    } catch (error) {
          return {"error":error}
    }
}

async function updateTrasaction(id,uptransact) {
    try {
        const dbtransact =await transaction.findByIdAndUpdate(id,uptransact,{new:true})
        if(!dbtransact){
            return {"error":"Transaction not found"}
        }
        return dbtransact
    } catch (error) {
        return {"error":error}
    }
}

async  function getTransaction(id){
    try {
        const dbtransact =await transaction.findById(id)
        if(!dbtransact){
            return {"error":"Transaction not found"}
        }
        return {Transactionid:dbtransact._id,Amount:dbtransact.amount,Type:dbtransact.type} 
    } catch (error) {
        return {"error":error}
    }
}

async  function getAllTransaction(){
    try {
        //console.log("Hi from Service")
        const dbtransact =await transaction.find()
        console.log(dbtransact)
        if(!dbtransact){
            return {"error":"Transactions not found"}
        }
        return dbtransact 
    } catch (error) {
        return {"error":error}
    }
}

async function deleteTransaction(id) {
    try {
        const dbtransact =await transaction.findByIdAndDelete(id)
        if(!dbtransact){
            return {"error":"Transaction not found"}
        }
        return {Transactionid:dbtransact._id,Amount:dbtransact.amount,Type:dbtransact.type} 
    } catch (error) {
        return {"error":error}
    }
    
}

export {addTransaction,deleteTransaction,updateTrasaction,getTransaction,getAllTransaction}