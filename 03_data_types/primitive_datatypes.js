console.log(typeof 10);     //number
console.log(typeof "10");   //string
console.log(typeof true);   //boolean
console.log(typeof undefined);  //undefined
console.log(typeof null);       //object
console.log(typeof 10n);        //bigint
console.log(typeof NaN);        //number
console.log(0.1 + 0.2 === 0.3);     //false
console.log(Number("42") + 1);      //43
console.log(Number("abc"));         //NaN -> it does not crash
console.log(Boolean("false"));      //true -> because any non-empty string is truthy

let a;
console.log(a);     //undefined