// 1
let x = "0";
if (x) {
    console.log("truthy");  //truthy
} else {
    console.log("falsy");
}

// 2
let a = NaN;
if (a === NaN) {
    console.log("equal");
} else {
    console.log("not equal");   //not equal
}

// 3
if ([]) console.log("A");   //A
if ({}) console.log("B");   //B
if ("") console.log("C"); else console.log("D");    //D

// 4
let y = 0;
if (y = 5) {
    console.log("yes", y);  //yes , 5
} else {
    console.log("no");
}

// 5
console.log("10" < "9");        
console.log("10" < 9);

// 6
let v = null;
if (v == null) console.log("A");
if (v === undefined) console.log("B");
if (!v) console.log("C");

// 7
let count = 0;
console.log(count ? "has" : "none");
let s = "false";
console.log(s ? "true" : "false");

// 8
let n = 5;
if (n > 3)
    if (n > 10)
        console.log("A");
    else
        console.log("B");