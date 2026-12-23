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
// Fibonacci Sequence
// Problem - Given a number 'n', find the first 'n' elements of the Fibonacci sequence
// In the mathematics, the Fibonacci sequence is a sequence in which each number is the sum of the two preceding ones.
// The first tow number in the sequence are 0 and 1.
// fibonacci(2) = [0,1]
// fibonacci(3) = [0,1,1]
// fibonacci(7) = [0,1,1,2,3,5,8]
function fibonacci(number) {
    const fib = [0,1];
    for (let i=2; i<number; i++){
        fib[i] = fib[i-1] + fib[i-2];
    }
    return fib;
}
// console.log(fibonacci(2)); // [0,1]
// console.log(fibonacci(3)); // [0,1,1]
// console.log(fibonacci(7)); // [0,1,1,2,3,5,8]

// Time complexity - Big O = O(n)

// ---------------------------------------------
// Factorial of a Number
// Problem - Given an integer 'n', find the factorial of that integer
// In mathematics, the factorial of a non-negative integer 'n', denoted n!, is the product of all positive integers less than or equal to 'n'.
// Factorial of zero is 1.
// factorial(4) = 4 * 3 * 2 * 1 = 24
// factorial(5) = 5 * 4 * 3 * 2 * 1 = 120

function factorialNum(num) {
    let result = 1;
    for (let i=2;i<=num; i++) {
        result = result * i;
    }
    return result;
}
// console.log(factorialNum(4));
// console.log(factorialNum(5));

// Big-O - O(n)

// ---------------------------------------------
// Prime Number
// Problem - Given a natural number 'n', determine if the number is prime or not
// A prime number is a natural number greater than 1 that is not a product of two smaller natural numbers
// isPrime(5) = true (1*5 or 5*1)
// isPrime(4) = false (1*4 or 2*2 or 4*1)

function isPrime(number) {
    if (number < 2) {
        return false;
    }
    for (let i=2; i<number; i++) {
        if (number % i === 0) {
            return false;
        }
    }
    return true;
}

// console.log(isPrime(1)); // false
// console.log(isPrime(5)); // true
// console.log(isPrime(4)); // false

// Big-O = O(n)

// Optimized Algorithm
//  Integers larger than the square root do not need to be checked because whenever 'n=a*b', one of the two factors 'a' and 'b' is less then or equal to the square root of 'n'
// n=2, a=4 and b=6
// The square root of 24 is 4.89
// 4 is less than 4.89
// a is less than the square root of n
// n=35, a=5 and b=7
// The square root of 35 is 5.91
// 5 is less than 5.91
// a is less than square root of n
function isPrime(number) {
    if (number < 2) {
        return false;
    }
    for (let i=2; i<= Math.sqrt(number); i++) {
        if (number % i === 0) {
            return false;
        }
    }
    return true;
}

// console.log(isPrime(1)); // false
// console.log(isPrime(5)); // true
// console.log(isPrime(4)); // false

// Big-O = O(sqrt(n))

// ---------------------------------------------
// Power of Two
// Problem - Given a positive integer 'n', determine if the number is power of 2 or not
// An integer is a power of two if there exist an integer 'x' such that 'n' === nˣ
// isPowerOfTwo(1) = true (2⁰)
// isPowerOfTwo(2) = true (2¹)
// isPowerOfTwo(5) = false

// Power of two - Pseudocode
// n = 8
// 8/2 = 4 (remainder 0)
// 4/2 = 2 (remainder 0)
// 2/2 = 1 (remainder 1)

function isPowerOfTwo(num) {
    if (num < 1) {
        return false;
    }
    while(num > 1) {
        if (num % 2 !== 0) {
            return false;
        }
        num = num / 2;
    }
    return true;
}

// console.log(isPowerOfTwo(1)); // true
// console.log(isPowerOfTwo(2)); // true
// console.log(isPowerOfTwo(5)); // false

// Big-O = O(logn)

// Optimized approach
function isPowerofTwoBitWise(num) {
    if (num < 1) {
        return false;
    }
    return (num & (num -1)) === 0
}

// console.log(isPowerOfTwo(1)); // true
// console.log(isPowerOfTwo(2)); // true
// console.log(isPowerOfTwo(5)); // false

// Bitwise Power of two
// 1 -> 1
// 2 -> 10
// 3 -> 100
// 4 -> 1000

// 1-0001   2-0010  3-0100  4-1000
// 0-0000   1-0001  2-0010  3-0100
// ------   ------  ------  ------
// 0-0000   0-0000  0-0000  0-0000

// Big-O = O(1)

// ---------------------------------------------
// Recursion

// What?
// Recursion is a problem solving technique where solution depends on solutions to smaller instances of the same problem
// Recursion is when function calls itself

// Why?
// A great technique to simplify your solution
// If you find yourself breaking down your problem into smaller versions of same problem, recursion is very useful

// Few points about recursion
// - Every recursive solution needs to have a base case - a condition to terminate the recusion.
// - Recursion might simplify solving a problem but it does not always translate to a faster solution. A recursive solution may be far worse compared to an iterative solution.
// - Recustion is a topic that is not the most straight forward to understand. Do not give up if you struggle with the concept.

// ---------------------------------------------
// Recursive fibonacci sequence
// Problem - Given a number 'n', find the nth element of the Fibonacci sequence
// In mathamatics, Fibonacci sequence is a sequence in which each number is the sum of the two precedings once.
// The first two number in the sequence are 0 and 1. (0,1,1,2,3,5,8,...)
// recursiveFibonacci(0) = 0
// recursiveFibonacci(1) = 1
// recursiveFibonacci(6) = 8

// Tips for recursive solutions
// - Figure out how to break down the problem into smaller versions of the same problem
// - Identify the base of recursion

// Defining the approach
// If F represents a function to calculate the Fibonacci number, then
// Fn = Fn-1 + Fn-2
// F0 = 0 and F1 = 1

// F2 = F1 + F0
// F2 = 1 + 0
// F2 = 1

function recursiveFibonacci(num) {
    if (num < 2) {
        return num;
    }
    return recursiveFibonacci(num - 1) + recursiveFibonacci(num - 2);
}

// console.log(recursiveFibonacci(0)); // 0
// console.log(recursiveFibonacci(1)); // 1
// console.log(recursiveFibonacci(6)); // 8

// Iterative - O(n)
// Recursive - O(2^n)

// ---------------------------------------------
// Recursive Factorial of a Number
// Problem - Given an integer 'n', find the factorial of that integer
// In mathematics, the factorial of a non-negative integer 'n', denoted n!, is the product of all positive integers less than or equal to 'n'.
// Factorial of zero is 1.
// factorial(4) = 4 * 3 * 2 * 1 = 24
// factorial(5) = 5 * 4 * 3 * 2 * 1 = 120

function recursiveFactorial(num) {
    if (num === 0 ) {
        return 1;
    }
    return num * recursiveFactorial(num-1)
}

// console.log(recursiveFactorial(0)); // 1
// console.log(recursiveFactorial(1)); // 1
// console.log(recursiveFactorial(4)); // 24
// console.log(recursiveFactorial(5)); // 120

// Big-O - O(n)

// ---------------------------------------------
// -> Search Algorithms

// Linear Search
// Problem - Given an array of 'n' elements and a target element 't', find the index of 't' in the array. Return -1 if the target element is not found in the array.
// arr = [-5, 2, 10, 4, 6], t = 10 -> should return 2
// arr = [-5, 2, 10, 4, 6], t = 6 -> should return 4
// arr = [-5, 2, 10, 4, 6], t = 20 -> should return -1

// Linear Search Pseudocode
// - Start at the first element in the array, and move towards the last
// - At each element though, check if the element is equals to the target element.
// - If element found, return the index of that element
// - If elemtn not found, return -1

function linearSearch(arr, target) {
    for (let i=0; i<arr.length; i++) {
        if(arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// let arr = [-5, 2, 10, 4, 6];
// console.log(linearSearch(arr, 10)); // 2
// console.log(linearSearch(arr, 6)); // 4
// console.log(linearSearch(arr, 20)); // -1

// Big-O - O(n)

// ---------------------------------------------
// Binary Search
// Problem - Given a sorted array of 'n' elements and a target element 't', find the index of 't' in the array. Return -1 if the target element is not found.
// arr = [-5, 2, 4, 6, 10], t = 10 -> should return 4
// arr = [-5, 2, 4, 6, 10], t = 6 -> should return 3
// arr = [-5, 2, 4, 6, 10], t = 20 -> should return -1

// Binary Search Pseudocode
// If the array is empty, return -1 as the element can not be found
// If the array has element, find the middle element in the array. If the target is equal to middle element, return the middle element index.
// If the target is less than the middle element, binary search left half of the array.
// If the target is greater than the middle element, binary search right half of the array.

function binarySearch(arr, target) {
    let leftIndex = 0;
    let rightIndex = arr.length - 1;
    while(leftIndex <= rightIndex) {
        let midIndex = Math.floor((leftIndex + rightIndex) / 2);
        if (arr[midIndex] === target) {
            return midIndex;
        }
        if (arr[midIndex] < target) {
            leftIndex = midIndex + 1;
        } else {
            rightIndex = midIndex - 1;
        }
    }
    return -1;
}

// console.log(binarySearch([-5, 2, 4, 6, 10], 10)); // 4
// console.log(binarySearch([-5, 2, 4, 6, 10], 6)); // 3
// console.log(binarySearch([-5, 2, 4, 6, 10], 20)); // -1

// Big-O = O(logn)

// ---------------------------------------------
// Recursive Binary Search
// Problem - Given a sorted array of 'n' elements and a target element 't', find the index of 't' in the array. Return -1 if the target element is not found.
// arr = [-5, 2, 4, 6, 10], t = 10 -> should return 4
// arr = [-5, 2, 4, 6, 10], t = 6 -> should return 3
// arr = [-5, 2, 4, 6, 10], t = 20 -> should return -1

function search(arr, target, leftIndex, rightIndex) {
    if (leftIndex > rightIndex) {
        return -1;
    }
    let midIndex = Math.floor((leftIndex + rightIndex) / 2);
    if (arr[midIndex] == target) {
        return midIndex;
    }
    if (arr[midIndex] < target) {
        leftIndex = midIndex +1;
    } else {
        rightIndex = midIndex -1;
    }
    return search(arr, target, leftIndex, rightIndex);
}

function recursiveBinarySearch(arr, target) {
    return search(arr, target, 0, arr.length -1);
}

// console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 10)); // 4
// console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 6)); // 3
// console.log(recursiveBinarySearch([-5, 2, 4, 6, 10], 20)); // -1

// Big-O = O(logn)

// ---------------------------------------------
// -> Sorting Algorithms

// Bubble Sort
// Problem - Given an array of integers, sort the array.
// const arr = [-6, 20, 8, -2, 4]
// bubbleSort(arr) => Should return [-6, -2, 4, 8, 20]

// Bubble sort idea
// - Compare adjacent elements in the array and swap the positions if they are not in the intended order
// - Repeate the instructions as you step through each element in the array
// - Once you step through the whole array with no swaps, the array is sorted

function bubbleSort(arr) {
    let swapped;
    do {
        swapped = false;
        for (let i=0; i< arr.length -1; i++) {
            if(arr[i] > arr[i+1]) {
                let temp = arr[i];
                arr[i] = arr[i+1];
                arr[i+1] = temp;
                swapped = true;
            }
        }
    } while (swapped);
}

// const arr = [8, 20, -2, 4, -6];
// bubbleSort(arr);
// console.log(arr) // [-6, -2, 4, 8, 20]

// Big-O = O(n^2)

// ---------------------------------------------
// Insertion Sort
// Problem - Given an array of integers, sort the array.
// const arr = [-6, 20, 8, -2, 4]
// insertionSort(arr) => Should return [-6, -2, 4, 8, 20]

// Insertion sort idea
// Virtually split the array into a sorted and an unsorted part
// Assume that the first element is already sorted and remaining elements are unsorted
// Select an unsorted element and compare with all elements in the sorted part
// If the elements in the sorted part is smaller that the selected element, proceed to next element in the unsorted part. Else, shift larger elements in the sorted part towards the right.
// Insert the selected element at the right index
// Repeate till all the unsorted elements are placed in the right order

function insertionSort(arr) {
    for(let i = 1; i<arr.length; i++) {
        let numberToInsert = arr[i];
        let j = i - 1;
        while(j >= 0 && arr[j] > numberToInsert) {
            arr[j+1] = arr[j];
            j = j-1;
        }
        arr[j+1] = numberToInsert;
    }
}

// const arr = [8, 20, -2, 4, -6];
// insertionSort(arr);
// console.log(arr); // [-6, -2, 4, 8, 20]

// Big-O = O(n^2)

// ---------------------------------------------
// Quick Sort
// Problem - Given an array of integers, sort the array.
// const arr = [-6, 20, 8, -2, 4]
// quickSort(arr) => Should return [-6, -2, 4, 8, 20]

// Quick sort idea
// Identify the pivot element in the array
// - Pick first element as pivot
// - Pick last element as pivot (Our approach)
// - Pick random element as pivot
// - Pick median as pivot

// Put everything that's smaller than the pivot into a 'left' array and everything that's greater than the pivot into a 'right' array
// Repeat the process for the individual 'left' and 'right' arrays till you have an array of length 1 which is sorted by definition
// Repeatedly concatenate the left array, pivot and right array till one sorted array remains

function quickSort(arr) {
    if(arr.length < 2) {
        return arr;
    }

    let pivot = arr[arr.length -1];
    let left = [];
    let right = [];
    for(let i=0; i<arr.length -1; i++) {
        if(arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }
    return [...quickSort(left), pivot, ...quickSort(right)];
}

// const arr = [8, 20, -2, 4, -6];
// console.log(quickSort(arr)); // [-6, -2, 4, 8, 20]

// Worst case - O(n^2)
// Avg case - O(nlogn)

// ---------------------------------------------
// Merge Sort
// Problem - Given an array of integers, sort the array.
// const arr = [-6, 20, 8, -2, 4]
// mergeSort(arr) => Should return [-6, -2, 4, 8, 20]

// Merge Sort idea
// - Divide the array into sub arrays, each containing only one element (An array with one element is consirdered sorted)
// - Repeatedly merge the sub arrays to produce new sorted sub arrays until there is only one sub array remaining. That will be the sorted array.
function mergeSort(arr) {
    if(arr.length < 2) {
        return arr;
    }
    const mid = Math.floor(arr.length / 2);
    const leftArray = arr.slice(0, mid);
    const righArray = arr.slice(mid);
    return merge(mergeSort(leftArray), mergeSort(righArray));
}

function merge(leftArray, righArray) {
    const sortedArray = [];
    while(leftArray.length && righArray.length) {
        if(leftArray[0] <= righArray[0]) {
            sortedArray.push(leftArray.shift());
        } else {
            sortedArray.push(righArray.shift());
        }
    }
    return [...sortedArray, ...leftArray, ...righArray];
}

// const arr = [8, 20, -2, 4, -6];
// console.log(mergeSort(arr)); // [-6, -2, 4, 8, 20]

// Big-O - O(nlogn)

// ---------------------------------------------
// -> Misc. Problems

// Cartesian Product
// Problem - Given two finite non-empty sets find their Cartesian Product
// In mathametics, specially set theory, the Cartesian product of two sets A and B, denoted A*B, is the set of all ordered pairs (a,b) where a is in A and b is in B

// const A = [1,2]
// const B = [3,4]
// A*B = [[1,3], [1,4], [2,3], [2,4]]

// const C = [1,2]
// const D = [3,4,5]
// C*D = [[1,3], [1,4], [1,5], [2,3], [2,4], [2,5]]

// Cartesian product idea
// Traverse each array and pair each element in the first array with each element in the second array

function cartesianProduct(arr1, arr2){
    let result = [];
    for(let i=0;i<arr1.length;i++) {
        for(j=0; j< arr2.length; j++) {
            result.push([arr1[i], arr2[j]]);
        }
    }
    console.log(result)
};

const arr1 = [1,2];
const arr2 = [3,4,5];
// console.log(cartesianProduct(arr1, arr2)); // [[1,3], [1,4], [1,5], [2,3], [2,4], [2,5]]

// Big-O = O(nm)

// ---------------------------------------------
// Climbing Staircase
// Problem - Given a staircase of 'n' steps, count the number of distinct ways to climb to the top. You can either climb 1 step or 2 steps at a time.
// n=1, climbingStaircase(1) = 1    | (1)
// n=2, climbingStaircase(2) = 2    | (1,1) and (2)
// n=3, climbingStaircase(3) = 3    | (1,1,1) (1,2) and (2,1)
// n=4, climbingStaircase(4) = 5    | (1,1,1,1) (1,1,2) (1,2,1) (2,1,1) and (2,2)

// Climbing Staircase idea
// At any given time, you can climb either 1 step or 2 steps
// If you have to climb to step 'n', we can only climb from step 'n-1' or 'n-2'
// Calculate the ways we can climb to 'n-1' and 'n-2' steps and add two
// climbStaircase(n) = climbStaircase(n-1) + climbStaircase(n-2)

function climbStaircase(n) {
    const noOfWays = [1,2];
    for(let i=2; i<=n; i++) {
        noOfWays[i] = noOfWays[i-1] + noOfWays[i-2];
    }

    return noOfWays[n-1];
}

// console.log(climbStaircase(1)); // 1
// console.log(climbStaircase(2)); // 2
// console.log(climbStaircase(3)); // 3
// console.log(climbStaircase(4)); // 5
// console.log(climbStaircase(5)); // 8

// Big-O = O(n)

// ---------------------------------------------
// Tower of Hanoi
// The objective of the puzzle is to move the entire stack to the last rod, obeying the following rules:
// - Only one disk may be moved at a time
// - Each move consist of taking the upper disk from one of the stacks and placing it on top of another stack or on an empty rod. And lastly,
// - No disk may be placed on top of a disk that is smaller

// Tower of Hanoi idea
// - Shift 'n-1' disk 'A' to 'B', using 'C' (when required)
// - Shift last disk from 'A' to 'C'
// - Shift 'n-1' disk from 'B' to 'C', using 'A' (when required)

function towerOfHanoi(n, fromRod, toRod, usingRod) {
    if(n===1) {
        console.log(`Move disk 1 from ${fromRod} to ${toRod}`);
        return;
    }
    towerOfHanoi(n-1, fromRod, usingRod, toRod);
    console.log(`Move disk ${n} from ${fromRod} to ${toRod}`);
    towerOfHanoi(n-1, usingRod, toRod, fromRod);
}

// towerOfHanoi(3, 'A', 'C', 'B');
// Move disk 1 from A to C
// Move disk 2 from A to B
// Move disk 1 from C to B
// Move disk 3 from A to C
// Move disk 1 from B to A
// Move disk 2 from B to C
// Move disk 1 from A to C

// Big-O = O(2^n) 

// ---------------------------------------------
// Algorithm design techniques

// Brute force -> Simple and exhaustive technique that evaluates every possible outcome to find the best solution. Ex.- Linear Search

// Greedy -> Choose the best option at the current time, without any consideration for the future. Ex.- Dijkstra's algorithm, Prim's algorithm and Kruskal's algorithm

// Divide and Conquer -> Divide the problem into smaller sub-problems. Each sub-problem is then solved and the partial solutions are recombined to deternmine the overall solution. 
// Ex.- Binary Search, Quick Sort, Merge Sort and Tower of Hanoi

// Dynamic Programming -> Divide the problem into sub-problems. Break it down in smaller but overlapping sub-problems. Store the result and reuse it for the same sub-problems. 
// This is called memoization and is a optimization technique that improves the time complexity of your algorithm. Ex.- Fibonacci Numbers and Climbing staircase

// Backtracking -> Generate all possible solutions. Check if the solution satisfies all given constrains and only then you proceed with generating subsequent solutions. 
// If the constraints are not satisfied, backtrack and go on the different path to find the solution. Ex.- N-Queens problem

// ---------------------------------------------