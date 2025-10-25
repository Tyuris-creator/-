function selection_sort(arr) {
  const len = arr.length;
  for (let i = 0; i < len - 1; i += 1) {
    let curMin = arr[i];
    let minIndex = i;
    for (let j = i + 1; j < len; j += 1) {
      let comparedValue = arr[j];
      if (comparedValue < curMin) {
        curMin = comparedValue;
        minIndex = j;
      }
    }
    const temp = arr[i];
    arr[i] = curMin;
    arr[minIndex] = temp;
  }
}

const test = [
  10000, -1000, -1, -10, -100, 5, 3, 1, 7, 5, 8, 9, 1231, 1231, 12, 12, 18, 12,
  12, 11, 9, 8, 7, 6, 5, 4, 3, 3, 2, 1, 10,100000000,112913,12312,12312312
];

selection_sort(test);

console.log(test);

// O(n^2) bad speed