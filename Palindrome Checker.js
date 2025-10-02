// palindrome.js
function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

const word = prompt("Enter a word:");
console.log(`${word} is ${isPalindrome(word) ? "" : "not "}a palindrome`);
