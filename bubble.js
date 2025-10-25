function bubble_sort(arr) {
  let swapped;
  const len = arr.length;
  do {
    swapped = false;
    for (let i = 0; i < len - 1; i += 1) {
      if (arr[i] > arr[i + 1]) {
        const temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        swapped = true;
      }
    }
  } while (swapped);
}

function bubble_sort2(arr) {
  const len = arr.length;
  for (let i = 0; i < len - 1; i++) {
    for (let j = 0; j < len - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

const test = [
  10000, -1000, -1, -10, -100, 5, 3, 1, 7, 5, 8, 9, 1231, 1231, 12, 12, 18, 12,
  12, 11, 9, 8, 7, 6, 5, 4, 3, 3, 2, 1, 10,
];

bubble_sort(test);

console.log(test);

// O(n^2) bad speed