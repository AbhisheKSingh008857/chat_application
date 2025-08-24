const jwt = require('jsonwebtoken');
const isAuthenticated = async(req,res,next)=>{
    try{
        console.log("Token from cookie:", req.cookies.token);
        const token = req.cookies.token;
        if(!token){
            console.log("No token found in cookies");
            return res.status(401).json({message:"User not authenticated."})
        };
        const decode =  jwt.verify(token,process.env.JWT_SECRET_KEY);
        console.log("Decoded token:", decode);
        
       
        if(!decode){
            return res.status(401).json({message:"Invalid token"});
        };
        req.user = {userId:decode.userId};
        next();

    }catch(error){
        console.log(error);
        return res.status(401).json({ message: "Token verification failed." });
    }

};
module.exports = { isAuthenticated };
