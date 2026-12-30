// Description:
// Instructions
// The goal of this kata is two-fold:

// Produce the Fibonacci sequence in the form of an array, containing a number of items equal to the input provided. The sequence starts with [1, 1]

// Replace all numbers in the sequence divisible by 3 with "Fizz"; numbers divisible by 5 with "Buzz"; and those divisible by both 3 and 5 with "FizzBuzz".

// For the sake of this kata, you can assume all input will be a positive integer.

// Examples
// 1  -->  [1]
// 5  -->  [1, 1, 2, "Fizz", "Buzz"]
// 20 -->  [1, 1, 2, "Fizz", "Buzz", 8, 13, "Fizz", 34, "Buzz", 89, "Fizz", 233, 377, "Buzz", "Fizz", 1597, 2584, 4181, "FizzBuzz"]
// Good Luck!

// My solution

var fibsFizzBuzz = function(n) {
  let arr = [];
  let result = [];
  for(let i = 0; i < n; i++){
    if(i === 0 || i === 1){
      arr.push(1);
    }else{
      arr.push(arr[i - 1] + arr[i - 2]);
    }
  }
 
  for(let i = 0; i < arr.length; i++){
    if(arr[i] % 3 === 0 && arr[i] % 5 === 0){
      result.push('FizzBuzz');
    }else if(arr[i] % 3 === 0){
      result.push('Fizz');
    }else if(arr[i] % 5 === 0){
      result.push('Buzz');
    }else{
      result.push(arr[i]);
    }
  }
  return result;
}