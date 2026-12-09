// Description:

// Sometimes people get tattoos, sometimes they wish they hadn't, sometimes the tattoos must go. Lets create a robot that can remove tattoos.

// Your robot function accepts one array argument called skinScan or skin_scan. I have supplied an example array below.

// [
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ','X','X',' ',' ',' ','X','X',' ',' '],
// [' ','X',' ',' ','X',' ','X',' ',' ','X',' '],
// [' ','X',' ',' ',' ','X',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ','X',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ',' ',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ',' ',' ',' ',' ','X',' '],
// [' ','X',' ',' ',' ',' ',' ',' ',' ','X',' '],
// [' ',' ','X',' ',' ',' ',' ',' ','X',' ',' '],
// [' ',' ',' ','X',' ',' ',' ','X',' ',' ',' '],
// [' ',' ',' ',' ','X',' ','X',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','X',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','X',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' ']
// ]
// Your task is to create a function for the robot function that will zap away the Xs and replace them with *s. Any array values that are not Xs must be left alone. Below is what skinScan or skin_scan should look like after the tattoo has been removed.

// [
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ','*','*',' ',' ',' ','*','*',' ',' '],
// [' ','*',' ',' ','*',' ','*',' ',' ','*',' '],
// [' ','*',' ',' ',' ','*',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ','*',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ',' ',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ',' ',' ',' ',' ','*',' '],
// [' ','*',' ',' ',' ',' ',' ',' ',' ','*',' '],
// [' ',' ','*',' ',' ',' ',' ',' ','*',' ',' '],
// [' ',' ',' ','*',' ',' ',' ','*',' ',' ',' '],
// [' ',' ',' ',' ','*',' ','*',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','*',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ','*',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' '],
// [' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' ']
// ]

// My solution

function robot(skinScan) {
  for(let i = 0; i < skinScan.length; i++){
   for(let j = 0; j < skinScan[i].length; j++){
      if(skinScan[i][j] === 'X'){
        skinScan[i][j] = '*';
      }
    }
  }
  return skinScan;
}