const { ratelimit } = require("../config/upstash");

const rateLimeter = async (req, res, next) => {
  try {
    const { success } = ratelimit.limit("my-rate-limit");
    if (!success) {
      return res.status(429).json({
        message: "Too many requests , please try again later",
      });
    }
    next();
  } catch (error) {
    console.log("Rate limit error ", error);
    next(error);
  }
};

module.exports = rateLimeter;
