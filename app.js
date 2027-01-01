// AI Tools Hub — Tool 1: Bangla Sentiment Check (browser version)
// A small lexicon-based starter. Later this moves to a FastAPI ML service.

const POSITIVE_WORDS = [
  "ভালো", "সুন্দর", "খুশি", "আনন্দ", "ধন্যবাদ", "চমৎকার", "দারুণ", "ভালোবাসা",
  "সফল", "জয়", "মজা", "শান্তি", "আলহামদুলিল্লাহ", "অসাধারণ", "প্রিয়",
  "good", "great", "happy", "love", "beautiful", "thanks", "excellent", "awesome"
];

const NEGATIVE_WORDS = [
  "খারাপ", "দুঃখ", "রাগ", "কষ্ট", "বিরক্ত", "ভয়", "ঘৃণা", "ব্যর্থ",
  "সমস্যা", "ঝামেলা", "অসুস্থ", "কান্না", "হতাশ", "বাজে",
  "bad", "sad", "angry", "hate", "terrible", "awful", "problem", "fail"
];

function checkSentiment(text) {
  const words = text.toLowerCase().split(/[\s,।.!?;:()"']+/).filter(Boolean);
  let score = 0;
  const found = [];

  for (const word of words) {
    if (POSITIVE_WORDS.includes(word)) { score += 1; found.push(word); }
    if (NEGATIVE_WORDS.includes(word)) { score -= 1; found.push(word); }
  }

  if (score > 0) return { label: "ইতিবাচক 🙂", score, found };
  if (score < 0) return { label: "নেতিবাচক 🙁", score, found };
  return { label: "নিরপেক্ষ 😐", score, found };
}

const input = document.getElementById("sentiment-input");
const button = document.getElementById("sentiment-button");
const result = document.getElementById("sentiment-result");

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) {
    result.textContent = "আগে একটা বাক্য লিখুন।";
    return;
  }
  const { label, score, found } = checkSentiment(text);
  const detail = found.length ? ` (পাওয়া শব্দ: ${found.join(", ")})` : "";
  result.textContent = `ফলাফল: ${label} · score ${score}${detail}`;
});
