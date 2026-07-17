//1
function greetUser() {
    setTimeout(function () {
        console.log("Hello, User");
    }, 3000);
}
greetUser();
//2
function countdown() {
    let count = 10;
    let interval = setInterval(function () {
        console.log(count);
        count--;
        if (count === 0) {
            console.log("Time's up!");
            clearInterval(interval);
        }
    }, 1000);
}

countdown();
//3
function countdown() {
    let count = 10;

    let interval = setInterval(function () {
        console.log(count);
        count--;
    }, 1000);

    setTimeout(function () {
        clearInterval(interval);
        console.log("Interval Stopped!");
    }, 5000);
}

countdown();
//4
let timer = setTimeout(function () {
    console.log("This will be cleared!");
}, 5000);

clearTimeout(timer);

console.log("Timeout Cleared!");