function sumOfDistinctElements(set1, set2) {
  let sum = 0;

  // Check each element of set1 against set2
  for (let i = 0; i < set1.length; i++) {
    let found = false;
    for (let j = 0; j < set2.length; j++) {
      if (set1[i] === set2[j]) {
        found = true;
        break;
      }
    }
    if (!found) {
      sum += set1[i];
    }
  }

  // Vice versa: check each element of set2 against set1
  for (let i = 0; i < set2.length; i++) {
    let found = false;
    for (let j = 0; j < set1.length; j++) {
      if (set2[i] === set1[j]) {
        found = true;
        break;
      }
    }
    if (!found) {
      sum += set2[i];
    }
  }

  return sum;
}

// Test
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
console.log(sumOfDistinctElements(set1, set2)); // Output: 13  (7 + 4 + 2)

// Problem 2

// ---- Procedure-style: result stored via reference object ----

function dotProductProcedure(v1, v2, result) {
  // result is passed by reference (it's an object)
  result.value = 0;
  for (let i = 0; i < v1.length; i++) {
    result.value += v1[i] * v2[i];
  }
  // No return — the caller reads result.value afterwards
}

function checkOrthogonalityProcedure(n, vectorPairs) {
  for (let pair = 0; pair < n; pair++) {
    const v1 = vectorPairs[pair][0];
    const v2 = vectorPairs[pair][1];
    const result = { value: 0 }; // mutable object = by reference
    dotProductProcedure(v1, v2, result); // procedure call
    if (result.value === 0) {
      console.log(`Pair ${pair + 1}: Orthogonal  (dot product = 0)`);
    } else {
      console.log(
        `Pair ${pair + 1}: NOT orthogonal  (dot product = ${result.value})`,
      );
    }
  }
}
