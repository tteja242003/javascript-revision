let a = [10, 20, 30];
a.push(40);
console.log(a);     //[ 10, 20, 30, 40 ]

a.splice(1, 0, 15);
console.log(a);     //[ 10, 15, 20, 30, 40 ]

a.splice(a.indexOf(20), 1);
console.log(a);     //[ 10, 15, 30, 40 ]

console.log(a.pop());
console.log(a);     //40

console.log(a.at(-1));      //30
console.log(a[-1]);     //undefined
console.log(a.slice().reverse());       //[ 30, 15, 10 ]
console.log(a.length);  //3
console.log(typeof a);      //object
console.log(Array.isArray(a));     //true
console.log([10, 9, 1].sort()); // [1, 10, 9 ] , so we should use a.sort((x,y)=>x-y)

console.log([10, 9, 1].sort((x,y)=>x-y))