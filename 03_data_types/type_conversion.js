console.log(Number("42") + Number("8")); //50
console.log(String(42) + 8);    //428
console.log(parseInt("42px"));      //42
console.log(Number("42px"));    //NaN
console.log(Number(""));        //0
console.log(Number(true));      //1
console.log([..."abc"]);    //["a","b","c"]
console.log([...new Set([1, 1, 2, 2])]);    //[1,2]
console.log(Boolean([]));   //true
console.log("5" * "2");     //10
console.log(null + 1);      //1

let a = [1, 2];
let b = a;
b.push(3);
console.log(a);     //[1,2,3]

let x = 5;
let y = x;
y += 1;
console.log(x, y);  //5 , 6
