// 1
let day = 3;
switch (day) {
    case 1:
        console.log("Mon");
        break;
    case 2:
        console.log("Tue");
        break;
    case 3:
        console.log("Wed"); //wed
        break;
    default:
        console.log("Other");
}

// 2
let x = 1;
switch (x) {
    case 1:
        console.log("one"); //one
    case 2:
        console.log("two"); //two
        break;
    case 3:
        console.log("three");
}

// 3
let color = "orange";
switch (color) {
    case "red":
    case "orange":
        console.log("warm");    //warm
        break;
    case "green":
    case "blue":
        console.log("cool");
        break;
    default:
        console.log("unknown");
}

// 4
let v = "1";
switch (v) {
    case 1:
        console.log("number");  
        break;
    case "1":
        console.log("string");  //strings
        break;
}

// 5
let n = 99;
switch (n) {
    case 1:
        console.log("one"); 
        break;
    case 2:
        console.log("two");
        break;
}
console.log("end"); //end

// 6
let m = 2;
switch (m) {
    default:
        console.log("default"); //default
    case 1:
        console.log("one");
        break;
    case 3:
        console.log("three");
}

// 7
let marks = 85;
switch (true) {
    case marks >= 90:
        console.log("A");
        break;
    case marks >= 80:
        console.log("B");   //B
        break;
    default:
        console.log("C");
}