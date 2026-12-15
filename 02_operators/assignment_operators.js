let x = 10;
x += 5;
console.log(x);     //15

x %= 4;
console.log(x);     //3

x **= 3;
console.log(x);     //27

x /= 9;
console.log(x);     //3

let a = 3, b = 8;
[a, b] = [b, a];
console.log(a, b);  //a=8 , b= 3

let name = null;
name ??= "Guest";
console.log(name);      //guest

let count = 0;
count ||= 10;
console.log(count);     //10

let y = 5;
let z = (y += 2);
console.log(z, y);      //z=7,y=7