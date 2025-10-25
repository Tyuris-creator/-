function insertion_sort(arr) {
  const len = arr.length;
  for (let i = 1; i < len; i += 1) {
    for (let j = i; j > 0; j -= 1) {
      if (arr[j - 1] <= arr[j]) {
        break;
      } else {
        const temp = arr[j];
        arr[j] = arr[j - 1];
        arr[j - 1] = temp;
      }
    }
  }
}

const test = [
  10000, -1000, -1, -10, -100, 5, 3, 1, 7, 5, 8, 9, 1231, 1231, 12, 12, 18, 12,
  12, 11, 9, 8, 7, 6, 5, 4, 3, 3, 2, 1, 10,
];

insertion_sort(test);

console.log(test);

// O(n^2) bad speed
