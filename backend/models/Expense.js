import mongoose from 'mongoose';

const expenseSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,
    },
    amount:{
        type:Number,
        required:true,
        default:0.0,
    },
    category:{
        type:String,
        required:true,
        trim:true,
        default:'Other',
    },
    date:{
        type:Date,
        default:Date.now
    }
})

const Expense=mongoose.model('Expense',expenseSchema)
export default Expense;