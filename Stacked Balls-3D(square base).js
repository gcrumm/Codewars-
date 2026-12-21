// Description:
// Background
// I have stacked some cannon balls in a square pyramid.

// Like this,

// cannon balls
// Kata Task
// Given the number of layers of my stack, what is the total height?

// Return the height as multiple of the ball diameter.

// Example
// The image above shows a stack of 4 layers.

// Notes
// layers >= 0
// approximate answers (within 0.001) are good enough

// My solution

function stackHeight3d(layers) {
   if(layers === 0) return 0;
   return 1 + (layers - 1) * (Math.sqrt(2) / 2);
}