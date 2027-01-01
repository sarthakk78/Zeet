import express from 'express';
import {body , validationResult} from 'express-validator'
import { register, login, getMe } from "../controllers/authController.js";
import { protect } from '../middleware/auth.js';


const router =express.Router();

 
// validation middleware
const handleValidationError = (req , res , next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            success : false,
            error : errors.array()[0].msg
        })
    }
    next();
}



// post req for register     /api/auth/register
router.post("/register" , 
    [
        body('name')
        .trim()
        .isLength({min:2 , max:50})
        .withMessage('Name must be between 2 and 50 characters'),
        
        
        body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please  provide a valid email'),



        body('password')
        .isLength({min:6 })
        .notEmpty()
        .withMessage('Password must contain atleast 6 characters'),
    ],
    console.log('Validation middleware called'),
    handleValidationError,
    register
)







// post req for login   /api/auth/login
router.post("/login" , 
    [
        body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please  provide a valid email'),


        
        body('password')
        .isLength({min:6 })
          .notEmpty()
        .withMessage('Password must contain atleast 6 characters'),
    ],
    console.log('Validation middleware called'),
    handleValidationError,
    login
)


// GET /api/auth/me
router.get("/me" ,protect,  getMe)

export default router;