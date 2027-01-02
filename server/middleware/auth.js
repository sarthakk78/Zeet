import { verifyToken } from "../utils/jwt.js";



export const protect = async (req , res , next ) => {
    try {
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer') ){
            token = req.headers.authorization.split(' ')[1];  //Extracr the token
        }
        if(!token){
          return  res.status(401).json({
                success : false,
                error :" Un-authorized user / No token provided",
            })
        }

        try {
            const decode =  verifyToken(token);
             req.user=decode;
             next();
        } catch (error) {
             res.status(401).json({
                success : false,
                error :" Un-authorized user / Invalid provided",
            }) 
        }
    } catch (error) {
        next(error);
        
    }
}