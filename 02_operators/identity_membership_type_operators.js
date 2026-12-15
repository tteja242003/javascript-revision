//JavaScript has no is or in the way Python does.
//------------------------------------------------

/* 
in checks keys, not values, same as a Python dictionary. 
But on an array, it checks the index: 2 in [10, 20, 30] is true (index 2 exists), 
and 20 in [10, 20, 30] is false.
*/ 
//------------------------------------------------

/*
To check a value, use .includes(): [10, 20, 30].includes(20) is true.
For a substring, use "hello".includes("ell"), which is true.

There is no is not. Use !== 
*/
//------------------------------------------------

let a = [1, 2, 3];
let b = [1, 2, 3];
let c = a;

console.log(a === b);   //false
console.log(a === c);   //true
console.log(2 in a);    //true
console.log(3 in a);    //false
console.log(a.includes(3));     //true
console.log("ell".includes("l"));       //true

let d = { name: "Sam", age: 20 };
console.log("name" in d);   //true
console.log("Sam" in d);    //false
console.log(typeof 5);      //number
console.log(typeof "5");    //string
console.log(typeof null);   //object
 