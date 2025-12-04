import transaction from "../models/transactionModel.js";
import mongoose from "mongoose";
async function addTransaction(atransact){
  
       const dbtransact=await transaction.create(atransact)
       return {Transactionid:dbtransact._id,Amount:dbtransact.amount,Type:dbtransact.type} 
    
}

async function updateTrasaction(id,uptransact) {
if (!mongoose.Types.ObjectId.isValid(id)) {
    const err = new Error("Invalid transaction id");
    err.statusCode = 400;
    throw err;
  }
const dbtransact = await transaction.findByIdAndUpdate(id, uptransact, { new: true });
  if (!dbtransact) {
    const err = new Error("Transaction not found");
    err.statusCode = 404;
    throw err;
  }
  return dbtransact;
}

async  function getTransaction(id){
    if (!mongoose.Types.ObjectId.isValid(id)) {
    const err = new Error("Invalid transaction id");
    err.statusCode = 400;
    throw err;
  }
  const dbtransact = await transaction.findById(id);
  if (!dbtransact) {
    const err = new Error("Transaction not found");
    err.statusCode = 404;
    throw err;
  }
  return dbtransact;
}

async  function getAllTransaction(){
     return await transaction.find();
}

async function deleteTransaction(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
    const err = new Error("Invalid transaction id");
    err.statusCode = 400;
    throw err;
  }
  const dbtransact = await transaction.findByIdAndDelete(id);
  if (!dbtransact) {
    const err = new Error("Transaction not found");
    err.statusCode = 404;
    throw err;
  }
  return dbtransact;
    
}

export {addTransaction,deleteTransaction,updateTrasaction,getTransaction,getAllTransaction}