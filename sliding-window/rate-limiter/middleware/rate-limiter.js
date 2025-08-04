// middleware/rateLimiter.js
const { SlidingWindow } = require("../sliding-window");

// Map to store request timestamps for each user
const userRequestsMap = new Map();

// Maximum number of requests allowed per user
const MAX_REQUESTS = 5;

// Time window in milliseconds (e.g., 1 minute)
const MAX_WINDOW_SIZE = 60 * 1000;

/**
 * Sliding Window Rate Limiter Middleware
 *
 * Each user is allowed MAX_REQUESTS within MAX_WINDOW_SIZE.
 * Requests exceeding the limit will receive a 429 response.
 */
const rateLimiter = (req, res, next) => {
  const userId = req.header("X-User-Id") || "anonymous";
  const currentTime = Date.now();

  let window = userRequestsMap.get(userId);
  if (!window) {
    window = new SlidingWindow(MAX_REQUESTS, MAX_WINDOW_SIZE);
    userRequestsMap.set(userId, window);
  }

  if (window.add(currentTime)) {
    next(); // Proceed to the next middleware/route
  } else {
    res.status(429).send("Rate limit exceeded. Please try again later.");
  }

  window.cleanup();

  if (window.size() === 0) {
    userRequestsMap.delete(userId); // Remove empty windows to free up memory
  }
};

module.exports = {
  rateLimiter,
  userRequestsMap,
};
