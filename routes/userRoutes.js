const express=require('express');
const router=express.Router();
const bcrypt=require('bcrypt');
const db=require('./../db');
const jwt=require('jsonwebtoken');
const autheticateUser = require('../auth');
router.post('/signup', async(req, res)=>{
    const {username, email, password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json({message:'All Fields are required'});
    }
    try{
        const [rows]=await db.execute('select id from users where email=? or username=?', [email, username]);
        if(rows.length >0){
            console.log('User already exists');
        }
        const hashedPassword=await bcrypt.hash(password, 10);
        console.log({username, email, hashedPassword});
        await db.execute(
            'insert into users(username, email, password) values (?,?,?)',
            [username, email, hashedPassword]
        );
        console.log('User Added Successfully');
        res.status(200).json({message: 'User Addedd'});
    }
    catch(err){
        console.log('Error Occured ', err);
        res.status(500).json({err: 'Internal Server Error'});
    }
});
router.post('/login', async(req, res)=>{
    const {email,password}=req.body;
    try{
        const [rows]=await db.execute('select * from users where email=?', [email]);
        if(rows.length==0){
            return res.status(400).json({message: 'User not found'});
        }
        const user=rows[0];
        const isMatch=await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: 'Invalid Credentials'});
        }
        const token=jwt.sign(
            {userId:user.id, email:user.email},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );
        res.status(200).json({message: 'Login Successfull', token});
    }
    catch(err){
        console.log('Error Occured ', err);
        res.status(501).json({err: 'Internal Server Error'});
    }
});
router.get('/profile',autheticateUser, async(req, res)=>{
    try{
        res.json({
            success:true,
            message:"User Profile fetched successfully",
            user:req.user
        });
    }
    catch(err){
        console.log('Error occured ', err);
        res.status(500).json({err: 'Internal Server Error'});
    }
})
module.exports=router;