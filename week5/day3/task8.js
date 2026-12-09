const vowels = ['a', 'A', 'e', 'E', 'I', 'i', 'o', 'O', 'u', 'U'];

function countVowels(str) {
    let count = 0;
    for (i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count += 1;
        }
    }
    return count;
}

console.log(`Testing countVowels with "Orange". Vowel Count:  ${countVowels("Orange")}`);
console.log(`Testing countVowels with "AaEeIiOoUu". Vowel Count:  ${countVowels("AaEeIiOoUu")}`);
