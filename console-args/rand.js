const readline = require('readline');


function random(min, max) {
    return Math.floor(Math.random() * (max - min +1)) + min;
}

const minNum = 0;
const maxNum = 100;

const secret = random(minNum, maxNum);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

console.log(`Загадано число в диапазоне от ${minNum} до ${maxNum}, попробуйте отгадать`);

rl.on("line", (input) => {
    const guess = parseInt(input.trim(), 10);

    if(isNaN(guess)) {
        console.log("необходимо ввести число");
        return;
    }
    if(guess === secret) {
        console.log(`Вы отгадали число ${secret}`);
        rl.close();
    } else if(guess > secret) {
        console.log("Ваше число больше загаданного")
    } else {
        console.log("Ваше число меньше загаданного.")
    }
}).on("close", () => {
    process.exit(0);
})