
const errorHandler=(err , req , res , next) => {
    let statusCode=err.statusCode || 500;
    let message =err.message || "Internal server error ! ";


    // monggose error
    if(err.name === 'ValidationError'){
            statusCode = 400;
            message = Object.values(err.errors).map(error => error.message).join(",  ")
    }


    // mongoose duplicate key error
    if(err.code === 11000){
        statusCode = 400;
        message = "Duplicate Field value enterded"
    }


    // JWT error
    if(err.name === 'JsonWebTokenError'){
        statusCode = 401;
        message = " Invalid token ";
    }


    if(err.name === 'TokenExpiredError'){
        statusCode = 401;
        message = "Token expired ";
    }

    console.log('Error' , err);

    res.status(statusCode).json({
        success : false,
        error : message,
    })


    // next is missing ☠️☠️☠️☠️
}



export default errorHandler;