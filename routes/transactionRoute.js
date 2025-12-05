import {Router} from "express"
import { changeTransaction, getallTransaction, getaTransaction, getSummary, newTransaction, removeTransaction } from "../controllers/transactionController.js"
import { authCheck } from "../middleware/authMiddleware.js"
import { validateTransaction } from "../middleware/validateTransaction.js"
import { catchHandler } from "../utils/catchHandlers.js"
const router = new Router()

router.post("/",authCheck,validateTransaction,catchHandler(newTransaction))
router.get("/transactions",authCheck,catchHandler(getallTransaction))
router.get("/summary",authCheck,catchHandler(getSummary))
router.get("/:id",authCheck,catchHandler(getaTransaction))
router.post("/:id",authCheck,catchHandler(changeTransaction))
router.delete("/:id",authCheck,catchHandler(removeTransaction))

export default router