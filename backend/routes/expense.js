import express from 'express'
import Expense from '../models/Expense.js'


const router=express.Router();

router.get('/',async (req,res)=>{
    try{
        const expenses= await Expense.find()
        res.json(expenses)
    }catch(error){
        res.status(500).json({message:error.message})
    }
});

router.post('/',async (req,res)=>{
    try{
        const {title,amount,date}=req.body
        const expense=new Expense({
            title,
            amount,
            date
        })
        await expense.save()
        res.status(201).json(expense)
    }catch(error){
        res.status(500).json({message:error.message})
    }
});

router.delete('/:id',async (req,res)=>{
    try{
        const {id}=req.params
        await Expense.findByIdAndDelete(id)
        res.status(200).json({message:'Expense deleted'})
    }catch(error){
        res.status(500).json({message:error.message})
    }
});

export default router;