// 1
let x = 8;
if (x > 5) {    
    if (x > 10) {
        console.log("A");
    } else {
        console.log("B");   //B
    }
} else {
    console.log("C");
}

// 2
let age = 20;
console.log(age >= 18 ? "adult" : "minor"); //adult

// 3
let a = 3;
if (a === 1 || 2) {
    console.log("yes"); //yes
} else {
    console.log("no");
}

// 4
let b = 3;
if ([1, 2].includes(b)) {
    console.log("yes");
} else {
    console.log("no");  //no
}

// 5
let c = 50;
if (0 < c < 10) {
    console.log("single digit");    //single digit
} else {
    console.log("not single digit");    
}

// 6
let user = null;
console.log(user?.name);    //undefined

// 7
let count = 0;
console.log(count ?? 10);   //0
console.log(count || 10);   //10

// 8
let d = null;
if (d === undefined) {
    console.log("A");
} else if (d == undefined) {
    console.log("B");   //B
}

// 9
let p = 4;
let q = 9;
let bigger = p > q ? p : q;
console.log(bigger);    //9

// 10
let marks = 85;
let grade = marks >= 90 ? "A" : marks >= 80 ? "B" : "C";
console.log(grade); //B