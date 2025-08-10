import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
    

    if(!token){
        return res.status(401).json({success:false, message:"Not Authorized Login"})
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)
       
         req.user = { id: decode.id };
        next();
    } catch (error) {
        res.status(400).json({success:false, message:error.message || "Invalid token !"})
    }
};

export default verifyToken;
