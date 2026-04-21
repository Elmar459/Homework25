function makeMultiplier(factor) {
    return function (number) {
        return number * factor;
    }
}

function makeCounter(start) {
    let count = start;
    return {
        increment() {
            count++;
        },
        getCount() {
            return count;
        }
    }
}