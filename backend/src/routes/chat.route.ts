import { Router } from "express";
import {generateResponse} from '../services/chat.service.js';

const router=Router();

router.post('/chat',async(req,res)=>{
    try{
        const {message}=req.body;
        const response =await generateResponse(message);
        res.json({
            success:true,
            response
        })
    }catch(err:any){
        console.log(err);
        res.status(500).json({
            success:false,
            error:"something went wrong"
        })
    }
})

export default router