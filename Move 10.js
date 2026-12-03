// Description:
// Move every letter in the provided string forward 10 letters through the alphabet.

// If it goes past 'z', start again at 'a'.

// Input will be a string with length > 0.

// My solution

function moveTen(s){
  let numbers = s.split('').map(char => char.charCodeAt(0) - 97);
  let shifted = numbers.map(num => (num + 10) % 26);
  return shifted.map(num => String.fromCharCode(num + 97)).join('');
}