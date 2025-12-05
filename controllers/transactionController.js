import * as transactionService from "../services/transactionService.js";

const newTransaction = async (req, res) => {
  const { user, amount, type } = req.body;
  if (!user || !amount || !type) {
    return res.status(400).json({ message: "All fields required" });
  }
  const result = await transactionService.addTransaction(req.body);
  return res.status(201).json(result);
};

const getaTransaction = async (req, res) => {
  const {id} =req.params
  const result = await transactionService.getTransaction(id);
  return res.status(200).json(result);
};

const getallTransaction = async (req, res) => {
  const user_id= req.user.id
  const result = await transactionService.getAllTransaction(user_id);
  return res.status(200).json(result);
};

const changeTransaction = async (req, res) => {
  const { id } = req.params;
  const updates = {};
  for (const key in req.body) {
    if (key !== "_id" && req.body[key] !== undefined) updates[key] = req.body[key];
  }
  const result = await transactionService.updateTrasaction(id, updates);
  return res.status(200).json(result);
};

const removeTransaction = async (req, res) => {
  const { id } = req.params;
  const deleted = await transactionService.deleteTransaction(id);
  return res.status(200).json({ message: `${deleted._id} Transaction ID removed` });
};


async function getSummary(req, res, next) {
    try {
        const userId = req.user.id; 
        
        const { category, startDate, endDate,year } = req.query;
    
        const result = await transactionService.getAnalytics(userId, {
            category,
            startDate,
            endDate,year
        });

        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
}

export {
  newTransaction,
  getaTransaction,
  getallTransaction,
  changeTransaction,
  removeTransaction,
  getSummary
};
