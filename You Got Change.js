// Description:
// Create a function that will take any amount of money and break it down to the smallest number of bills as possible. Only integer amounts will be input, NO floats. This function should output a sequence, where each element in the sequence represents the amount of a certain bill type. The sequence will be set up in this manner:

// sequence[0] ---> represents $1 bills

// sequence[1] ---> represents $5 bills

// sequence[2] ---> represents $10 bills

// sequence[3] ---> represents $20 bills

// sequence[4] ---> represents $50 bills

// sequence[5] ---> represents $100 bills

// In the case below, we broke up $365 into 1 $5 bill, 1 $10 bill, 1 $50 bill, and 3 $100 bills:

// 365 =>  [0,1,1,0,1,3]
// In this next case, we broke $217 into 2 $1 bills, 1 $5 bill, 1 $10 bill, and 2 $100 bills:

// 217 => [2,1,1,0,0,2]

// My solution

function giveChange(amount) {
  let bills = [1, 5, 10, 20, 50, 100];
  let billAmount = [0, 0, 0, 0, 0, 0];
  for(let i = bills.length - 1; i >= 0; i--){
    billAmount[i] = Math.floor(amount / bills[i]);
    amount = amount % bills[i];
  }
  return billAmount;
}