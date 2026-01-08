// Problem 1: Reverse a String

function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log("---------------------Problem 1---------------------:")
console.log("Reversed of a string:", reverseString("hello"));



// Problem 2: Count Vowels in a String

function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (const char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
console.log("---------------------Problem 2---------------------:")
console.log("Number of vowels :", countVowels("hello"));



// Problem 3: Check for Palindrome
function isPalindrome(str) {
    const reversed = str.split("").reverse().join("");
    return str === reversed;
}

console.log("---------------------Problem 3---------------------:")
console.log("Palindrome:",isPalindrome("hello")); 
console.log("Palindrome:",isPalindrome("madam")); 



// Problem 4: Find the Maximum Number

function findMaximum(numbers) {
    let max = numbers[0];
    for (const number of numbers) {
        if (number > max) {
            max = number;
        }
    }
    return max;
}
const maxNumberArray = [5, 1, 9, 3];
const maximumNumber = findMaximum(maxNumberArray);
console.log("---------------------Problem 4---------------------:");
console.log("Maximum number:",maximumNumber);



// Problem 5: Remove Duplicates from an Array

function removeDuplicates(numbers) {
    const unique = [];
    for (const number of numbers) {
        if (unique.includes(number) === false) {
            unique.push(number);
        }
    }
    return unique;
}
const findUnique = [1,2,5,2,3,3,4];
const uniqueArray= removeDuplicates(findUnique);
console.log("---------------------Problem 5---------------------:")
console.log("Unique numbers:",uniqueArray);



// Problem 6: Sum of All Numbers in an Array

function sumOfNumbers(numbers) {
    let sum = 0;
    for (const number of numbers) {
        console.log(number);
        sum += number;
    }
    return sum;
}
console.log("---------------------Problem 6---------------------");
const numbersArray = [1, 2, 3, 4];
const sum = sumOfNumbers(numbersArray);
console.log("Sum of all numbers:",sum);



// Problem 7: Find Even Numbers in an Array

function findEvenNumbers(numbers) {
    const evenNumbers = [];
    for (const number of numbers) {
        if (number % 2 === 0) {
            evenNumbers.push(number);
        }
    }
    return evenNumbers;
}
const evenNumbersArray = [1, 2, 3, 4, 5, 6];
const evenNumbers = findEvenNumbers(evenNumbersArray);
console.log("---------------------Problem 7---------------------");
console.log("Even numbers:",evenNumbers);



//Problem 8: Capitalize First Letter of Each Word

function capitalizeWords(str) {
    return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}

console.log("---------------------Problem 8---------------------:")
console.log(capitalizeWords("hello world"));



// Problem 9: Find the Factorial of a Number

function factorial(n) {
    let factorialNumber = 1;

    for (let i = 1; i <= n; i++) {
        factorialNumber = factorialNumber * i;

    }

    return factorialNumber;
}
console.log("---------------------Problem 9---------------------")
console.log("Factorial :", factorial(5)); 



// Problem 10: PingPong Challenge

function pingPong() {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
}
console.log("---------------------Problem 10---------------------");
pingPong();



