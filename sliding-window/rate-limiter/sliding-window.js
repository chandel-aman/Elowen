class SlidingWindow {
  constructor(limit, windowSize) {
    this.limit = limit;
    this.windowSize = windowSize;
    this.timestamp = [];
    this.start = 0;
  }

  add(now) {
    /**
     * We need to slide the window by moving the start forward,
     * and adding the new timestamp at the end
     * if it has not exceeded the limit
     */

    /**
     * here we need to check if the start is within the length of the timestamp array
     * and we also need to check if the last timestamp has expired, meaning,
     * that the last timestamp is older than the window size.
     * So we need to move the start forward.
     */
    while (
      this.start < this.timestamp.length &&
      this.timestamp[this.start] <= now - this.windowSize
    ) {
      this.start++;
    }

    // now we need to add the timestamp if limit has not exceeded
    if (this.timestamp.length < this.limit) {
      this.timestamp.push(now);
      return true;
    } else {
      return false;
    }
  }

  getOldest() {
    return this.timestamp[this.start] || 0;
  }

  size() {
    return this.timestamp.length - this.start;
  }

  cleanup() {
    if (this.size() === 0) {
      this.timestamp = [];
      this.start = 0;
    }
  }
}

module.exports = { SlidingWindow };
