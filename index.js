// What is an algoritham?
// An algoritham is a set of well-defined set of instructions to solve a particular problem.

// -------------------------------------------
// Why algorithms?
// As a developer, you're going to come across problems that you need to solve
// Learning algorithms translates to learning different techniques to efficiently solve those problems
// One Problem can be sovled in many ways using different algorithms
// Every algorithm comes with its own tradeoffs when it comes to performance

// --------------------------------------------
// Time and Space Complexity
// Algorithm Analysis - We evaluate the performance of an algorithm in terms of it's input size
// Time complexity - Amount of time taken by an algorithm to run, as a function of input size
// Space complexitiy - Amout of memory taken by an algorithm to run, as a function of input size

// By evaluating agains the input size, the analysis is not only machine independent but the xomparison is also more appropriate.
// There is no one solution that workds every single time. It's always good to know multiple ways to sovlve the problem and use the best solution, given your constraints
// If you app needs to be very quick and has plenty of memory to work with, you don' have to worry about space complexity
// If you have very little memory to work with, you should pick a solution that is relatively slower but needs less space

// How to represent complexity?
// Asymptotic notations
// - Mathematical tools to represent time and space complexity
// 1. Big-O Notation - Worst case complexity
// 2. Omega Notation - Best case complexity
// 3. Theta Notation - Average case complexity
// ---------------------------------------------

// Big-O Notation
// The worst case complexity of an algorithm is represented using the Big-O notation
// Big-O notation describes the complexity of an algorithm using algebraic terms
// It has two important characteristics
// - It is expressed in terms of the input
// - It focuses on the bigger picture without getting caught up in the minute details

// -> Big-O Complexity (Fastest to Slowest)
// O(1)       - Constant
// O(log n)   - Logarithmic (Input size reduces by a fraction, e.g., half, every iteration)
// O(n)       - Linear
// O(n log n) - Linearithmic / Log-linear
// O(n²)      - Quadratic (O(n^2))
// O(n³)      - Cubic
// O(2ⁿ)      - Exponential (O(2^n))
// O(n!)      - Factorial

// ---------------------------------------------
// Objects and Arrays Big-O

// Objects - Big-O
// An object is a collection of key value pairs
// Insert - O(1)
// Remove - O(1)
// Access - O(1)
// Search - O(n)
// Object.keys() - O(n)
// Object.values() - O(n)
// Object.entries - O(n)

// Arrays - Big-O
// An array is an ordered collection of values
// Insert / remove at end - O(1)
// Insert /remove at beginning - O(n)
// Access - O(1)
// Search - O(n)
// Push/ pop - O(1)
// Shift / unshift / concat / slice / splice - O(n)
// forEach / map / filter / reduce - O(n)

// ---------------------------------------------