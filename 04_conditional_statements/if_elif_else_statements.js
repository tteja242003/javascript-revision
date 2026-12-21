// 1
let x = 15;
if (x > 20) {
    console.log("A");
} else if (x > 10) {    
    console.log("B");   //B
} else if (x > 5) {
    console.log("C");
} else {
    console.log("D");
}

// 2
let y = 7;
if (y % 2 === 0) {
    console.log("even");
} else {
    console.log("odd"); //odd
}

// 3
let marks = 85;
if (marks >= 90) {
    console.log("A");
}
if (marks >= 80) {
    console.log("B");   //B
}
if (marks >= 70) {
    console.log("C");   //C
}

// 4
let name = "";
if (name) {
    console.log("has name");    
} else {
    console.log("empty");   //empty
}

// 5
let items = [];
if (items) {
    console.log("truthy");  //truthy
} else {
    console.log("falsy");
}

// 6
let age = 18;
if (age > 18) {
    console.log("adult");
} else if (age === 18) {
    console.log("just 18");     //just 18
} else {
    console.log("minor");
}

// 7
let z = 0;
if (z) {
    console.log("yes");
}
console.log("done");    //done

// 8
let n = 1;
if (n > 3)
    console.log("A");
    console.log("B");   //B