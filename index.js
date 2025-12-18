function classifyNumber(n) {
    if (n > 0) {
        console.log("Positive");
    } else if (n < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
        return;
    }
}

function checkAgeGroup(age) {
    if (age < 0 || age > 120) {
        console.log("Invalid age");
    } else if (age <= 12) {
        console.log("Child");
    } else if (age <= 17) {
        console.log("Teen");
    } else if (age <= 64) {
        console.log("Adult");
    } else {
        console.log("Senior");
    }
}

function analyzeText(text) {
    console.log("total characters")
    let vowels="aeiuo"
    let vowelcount="0"

    for (let char of text.toLowerCase()) {
        if (vowels.includes(char)) {
            vowelCount++;
        }
    }

}

console.log("total vowels" ,vowel count)

let cleanedText = "";
for (let char of text.toLowerCase()) {
    if (char !== " ") {
        cleanedText += char;
    }
}

let reseversedtext =""
for (let i = cleanedText.length - 1; i >= 0; i--) {
    resevrsedtext += cleanedText[i]
}

if (cleanedText === reversedText) {
    console.log("Palindrome: Yes");
} else {
    console.log("Palindrome: No");
}

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else if (isPrime(i)) {
        console.log("Prime");
    } else {
        console.log(i);
    }
}

const user+{
    name: "Nugo"
    scores: [10, 20, 30, 40]
};

let sum = 0;
for (let score of user.scores) {
    sum += score;
}
let average = sum / user.scores.length;

user.passed = average >= 25;

console.log(user)

const calc = (a, b, type) => ({
    add: a + b,
    sub: a - b,
    mul: a * b,
    div: b !== 0 ? a / b : "Cannot divide by 0"
}[type] ?? "Invalid");

function validatePassword(password) {
    if (password.length < 8) return false;

    let hasNumber = false;
    let hasUppercase = false;
    let hasSpace = false;

    for (let char of password) {
        if (char >= "0" && char <= "9") hasNumber = true;
        else if (char >= "A" && char <= "Z") hasUppercase = true;
        else if (char === " ") hasSpace = true;
    }

    return hasNumber && hasUppercase && !hasSpace;
}
