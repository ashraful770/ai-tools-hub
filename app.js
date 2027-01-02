// AI Tools Hub — Tool 1: Bangla Sentiment Check (browser version)
// A small lexicon-based starter. Later this moves to a FastAPI ML service.
//
// Day 2 note (2027-01-02): I noticed "ভালো না" was still counted as
// positive, so today I added simple negation handling and a confidence
// score. It is still a word-list approach, not a trained model yet.

const POSITIVE_WORDS = [
  "ভালো", "সুন্দর", "খুশি", "আনন্দ", "ধন্যবাদ", "চমৎকার", "দারুণ", "ভালোবাসা",
  "সফল", "জয়", "মজা", "শান্তি", "আলহামদুলিল্লাহ", "অসাধারণ", "প্রিয়",
  "উপকারী", "সহজ", "উপভোগ", "গর্বিত", "আশা",
  "good", "great", "happy", "love", "beautiful", "thanks", "excellent", "awesome"
];

const NEGATIVE_WORDS = [
  "খারাপ", "দুঃখ", "রাগ", "কষ্ট", "বিরক্ত", "ভয়", "ঘৃণা", "ব্যর্থ",
  "সমস্যা", "ঝামেলা", "অসুস্থ", "কান্না", "হতাশ", "বাজে",
  "কঠিন", "ক্লান্ত", "চিন্তা", "ভুল",
  "bad", "sad", "angry", "hate", "terrible", "awful", "problem", "fail"
];

// Words that flip the feeling of a nearby sentiment word.
// Bangla usually puts "না" after the word ("ভালো না"), while English
// puts "not" before it ("not good"), so I check both neighbours.
const NEGATION_WORDS = ["না", "নয়", "নেই", "not", "no", "never"];

function checkSentiment(text) {
  const words = text.toLowerCase().split(/[\s,।.!?;:()"']+/).filter(Boolean);
  let score = 0;
  const found = [];

  words.forEach((word, index) => {
    let value = 0;
    if (POSITIVE_WORDS.includes(word)) value = 1;
    if (NEGATIVE_WORDS.includes(word)) value = -1;
    if (value === 0) return;

    const before = words[index - 1];
    const after = words[index + 1];
    const negated = NEGATION_WORDS.includes(before) || NEGATION_WORDS.includes(after);
    if (negated) value = -value;

    score += value;
    found.push(negated ? `${word} (negated)` : word);
  });

  // Confidence: how one-sided the matched words are.
  // 2 positive + 0 negative = 100%, 1 positive + 1 negative = 0%.
  const confidence = found.length
    ? Math.round((Math.abs(score) / found.length) * 100)
    : 0;

  if (score > 0) return { label: "ইতিবাচক 🙂", score, confidence, found };
  if (score < 0) return { label: "নেতিবাচক 🙁", score, confidence, found };
  return { label: "নিরপেক্ষ 😐", score, confidence, found };
}

// Only wire up the page when we are actually in a browser.
// This guard also lets me run the same function from Node tests.
if (typeof document !== "undefined") {
  const input = document.getElementById("sentiment-input");
  const button = document.getElementById("sentiment-button");
  const result = document.getElementById("sentiment-result");

  button.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) {
      result.textContent = "আগে একটা বাক্য লিখুন।";
      return;
    }
    const { label, score, confidence, found } = checkSentiment(text);
    const detail = found.length ? ` (পাওয়া শব্দ: ${found.join(", ")})` : "";
    result.textContent =
      `ফলাফল: ${label} · score ${score} · confidence ${confidence}%${detail}`;
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { checkSentiment };
}
