// Simple checks for the Bangla Sentiment Check.
// Run with: node tests/sentiment.test.js
// No test framework yet — plain assert is enough while I am learning.

const assert = require("assert");
const { checkSentiment } = require("../app.js");

// Plain positive and negative sentences.
assert.strictEqual(checkSentiment("আজকের দিনটা খুব সুন্দর, আমি অনেক খুশি").score, 2);
assert.strictEqual(checkSentiment("মনটা খারাপ, অনেক কষ্ট হচ্ছে").score, -2);

// No sentiment words -> neutral, zero confidence.
const neutral = checkSentiment("আমি বাজারে যাচ্ছি");
assert.strictEqual(neutral.score, 0);
assert.strictEqual(neutral.confidence, 0);

// Bangla negation comes after the word: "ভালো না" is not positive.
assert.strictEqual(checkSentiment("কাজটা ভালো না").score, -1);
// "খারাপ না" flips the other way.
assert.strictEqual(checkSentiment("খাবারটা খারাপ না").score, 1);

// English negation comes before the word: "not good".
assert.strictEqual(checkSentiment("this is not good").score, -1);

// Mixed feelings cancel out and confidence drops to 0.
const mixed = checkSentiment("ভালো কিন্তু খারাপ");
assert.strictEqual(mixed.score, 0);
assert.strictEqual(mixed.confidence, 0);

// One-sided matches give full confidence.
assert.strictEqual(checkSentiment("সুন্দর আর চমৎকার").confidence, 100);

console.log("All sentiment tests passed.");
