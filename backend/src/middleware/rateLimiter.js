import ratelimit from "../config/upstash.js";


const rateLimter = async (req , res , next) =>{

    // rate limiting is done per user

    try {
        const key = req.ip || req.headers["x-forwarded-for"] || "anonymous";
        const {success} = await ratelimit.limit(String(key));

        if(!success){
            return res.status(429).json({
                message: "Too many requests, please try again later!"
            })
        }

        next()
    } catch (error) {
        console.error("Rate limit error (continuing anyway):", error);
        next(); // Fail open - don't crash the app if rate limiting fails
    } 


};

export default rateLimter;