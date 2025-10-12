import ratelimit from "../config/upstash.js";


const rateLimter = async (req , res , next) =>{

    // rate limiting is done per user

    try {
        const {success} = await ratelimit.limit("my-limit-key");

        if(!success){
            return res.status(429).json({
                message: "Too many requests, please try again later!"
            })
        }

        next()
    } catch (error) {
        console.log("Rate limit error", error);

        next(error)
    } 


};

export default rateLimter;