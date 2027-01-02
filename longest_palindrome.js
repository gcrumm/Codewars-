// Description:
// Longest Palindrome
// Find the length of the longest substring in the given string s that is the same in reverse.

// As an example, if the input was “I like racecars that go fast”, the substring (racecar) length would be 7.

// If the length of the input string is 0, the return value must be 0.

// Example:
// "a" -> 1 
// "aab" -> 2  
// "abcde" -> 1
// "zzbaabcd" -> 4
// "" -> 0

// My solution

function longestPalindrome(s){
  if(!s || s.length === 0) return 0;
  let max = 1;
  
  function longestPal(l, r) {
    while( l >= 0 && r <  s.length && s[l] === s[r]){
      let current = r - l + 1;
      if(current > max){
        max = current;
      }
      l--;
      r++;
    }
  }
  
  for(let i = 0; i < s.length; i++){
    longestPal(i, i);
    longestPal(i, i + 1);
  }
  return max;
} 