import ratelimit from "../config/upstash.js";

const rateLimit = async (req, res, next) => {
    try {
        const identifier = req.ip;

        const { success } = await ratelimit.limit(identifier);

        if (!success) {
            return res.status(429).json({
                message: "Too many requests, please try again later.",
            });
        }
        next();
    } catch (error) {
        console.error("Rate Limit error:", error.message);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

export default rateLimit;
// };

// export default rateLimit;
