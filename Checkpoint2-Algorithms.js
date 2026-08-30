// Algorithm: Read a sentence ending with a point, character by character
// Determine:
//   1. Length of the sentence (number of characters)
//   2. Number of words (words separated by a single space)
//   3. Number of vowels (a, e, i, o, u)

// Each character is treated separately.
// The last character is the point.
// Three variables are used as counters.

function analyzeSentence(sentence) {
  // Three counters
  let charCount = 0; // counts characters
  let wordCount = 0; // counts words
  let vowelCount = 0; // counts vowels

  // Set of vowels for checking
  const vowels = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"]);

  // Flag to detect word boundaries (space → letter = new word)
  let inWord = false;

  // Read the sentence character by character
  for (let i = 0; i < sentence.length; i++) {
    let ch = sentence[i];

    // 1) Increment character counter for every character
    charCount++;

    // 2) Check if the character is a vowel and increment vowel counter
    if (vowels.has(ch)) {
      vowelCount++;
    }

    // 3) Detect word boundaries to increment word counter
    //    If character is not a space and not the point,
    //    and we were not already inside a word, then a new word starts.
    if (ch !== " " && ch !== ".") {
      if (!inWord) {
        wordCount++;
        inWord = true;
      }
    } else {
      inWord = false;
    }

    // Stop when the point (last character) is reached
    if (ch === ".") {
      break;
    }
  }

  return { charCount, wordCount, vowelCount };
}
