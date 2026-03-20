function findKthPositive(arr, k) {
    let count = 0;
    let current = 1;
    let i = 0;
    while (count < k) {
        if (i < arr.length && arr[i] === current) {
            i++;
        } else {
            count++;
            if (count === k) return current;
        }
        current++;
    }
    return current;
}
console.log(findKthPositive([2, 3, 4, 7, 11], 5));