const jwt=require('jsonwebtoken');
const autheticateUser=(req, res, next)=>{
    const token=req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(404).json({message: 'Token is required'});
    }
    try{
        const decoded=jwt.verify(token, process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }
    catch(err){
        console.log('Error Occured ', err);
        res.status(501).json({err: 'Internal Server Error'});
    }
}
module.exports=autheticateUser;