import {Router} from "express"
import { changeTransaction, getallTransaction, getaTransaction, newTransaction, removeTransaction } from "../controllers/transactionController.js"
const router = new Router()

router.post("/",newTransaction)
router.get("/transactions",getallTransaction)
router.get("/:id",getaTransaction)
router.post("/:id",changeTransaction)
router.delete("/:id",removeTransaction)

export default router