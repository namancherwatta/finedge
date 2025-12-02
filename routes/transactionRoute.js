import {Router} from "express"
import { changeTransaction, getaTransaction, newTransaction, removeTransaction } from "../controllers/transactionController.js"
const router = new Router()

router.post("/new",newTransaction)
router.get("/:id",getaTransaction)
router.post("/:id",changeTransaction)
router.delete("/:id",removeTransaction)

export default router