import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    amount:{
        type:Number,
        required:true,
        min: 0
    },
    type:{
        type: String,
        required:true,
        enum:["credit","debit"],
        default:"debit"
    },
    category: {
        type: String,
        required: true,
        enum: [
                "Food",
                "Transport",
                "Shopping",
                "Salary",
                "Rent",
                "Entertainment",
                "Healthcare",
                "Others"
            ],
        default: "Others"
        },

    date:{
        type:Date,
        required:true,
        default: Date.now
    }
})


export default mongoose.model("transaction",transactionSchema)