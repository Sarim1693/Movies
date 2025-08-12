const express=require('express');
const router=express.Router();
const axios = require('axios');
const TMBD_Key=process.env.TMDB_API_KEY;
router.get('/search', async(req, res)=>{
    const query=req.query.query;
    if(!query){
        return res.status(401).json({message: 'Query Parameter is required'});
    }
    try{
        const url=`https://api.themoviedb.org/3/search/movie?api_key=${TMBD_Key}&query=${encodeURIComponent(query)}`;
        const response=await axios.get(url, {timeout:10000});
        console.log('Query Fetched Successfully');
        res.status(200).json(response.data);
    }
    catch(err){
        console.log('Error occured', err);
        res.status(500).json({err: 'Internal Server Error'});
    }
});
router.get('/:id', async(req, res)=>{
    const {id}=req.params;
    if(!id){
        return res.status(404).json({message: 'Please provide id '});
    }
    try{
        const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${TMBD_Key}`;
        const response=await axios.get(url,{timeout:10000});
        console.log("Query fetched successfully");
        res.status(200).json(response.data);
    }
    catch(err){
        console.log('Error Occured ', err);
        res.status(501).json({err: 'Internal Server Error'});
    }
})
module.exports=router;