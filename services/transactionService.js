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

async  function getAllTransaction(user_id){
     return await transaction.find({user:user_id});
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

// async function getAnalytics(userId, filters) {
//     let query = { user: userId }; 

//     if (filters.category) {
//         query.category = filters.category;
//     }

//     if (filters.startDate || filters.endDate) {
//         query.date = {};
//         if (filters.startDate) query.date.$gte = new Date(filters.startDate);
//         if (filters.endDate) query.date.$lte = new Date(filters.endDate);
//     }
// 
//     const records = await transaction.find(query);

//     const totalIncome = records
//         .filter(t => t.type === "credit")
//         .reduce((sum, t) => sum + t.amount, 0);

//     const totalExpense = records
//         .filter(t => t.type === "debit")
//         .reduce((sum, t) => sum + t.amount, 0);

//     const balance = totalIncome - totalExpense;

//     return {
//         totalIncome,
//         totalExpense,
//         balance,
//         count: records.length,
//     };
// }
async function getAnalytics(userId, filters) {
  
    let query = { user: userId };

    if (filters.category) {
        query.category = filters.category;
    }

    const hasDateRange = filters.startDate || filters.endDate;

    if (hasDateRange) {
        query.date = {};
        if (filters.startDate) query.date.$gte = new Date(filters.startDate);
        if (filters.endDate) query.date.$lte = new Date(filters.endDate);
    }

    const records = await transaction.find(query);

    const totalIncome = records
        .filter(t => t.type === "credit")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = records
        .filter(t => t.type === "debit")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpense;

    let response = {
        totalIncome,
        totalExpense,
        balance,
        count: records.length,
    };
 
    if (!hasDateRange && filters.year) {

        const year = Number(filters.year);

        let monthlyTrend = {};

        for (let month = 0; month < 12; month++) {

            const start = new Date(year, month, 1);
            const end = new Date(year, month + 1, 0, 23, 59, 59);

            const monthRecords = records.filter(t =>
                t.date >= start && t.date <= end
            );

            if (monthRecords.length > 0) {
                const income = monthRecords
                    .filter(t => t.type === "credit")
                    .reduce((sum, t) => sum + t.amount, 0);

                const expense = monthRecords
                    .filter(t => t.type === "debit")
                    .reduce((sum, t) => sum + t.amount, 0);

                monthlyTrend[month + 1] = {
                    income,
                    expense,
                    balance: income - expense,
                    count: monthRecords.length,
                };
            }
        }

        response.monthlyTrend = monthlyTrend;
    }

    return response;
}


export {addTransaction,deleteTransaction,updateTrasaction,getTransaction,getAllTransaction,getAnalytics}