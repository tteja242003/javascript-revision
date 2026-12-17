let d = { name: "Teja", age: 23 };
d.city = "Hyd";
console.log(d);     //{ name: 'Teja', age: 23, city: 'Hyd' }

console.log(d.name);    //Teja
console.log(d.salary);      //undefined
console.log(d.salary ?? 0);     //0
console.log(Object.keys(d).length); //3
console.log("age" in d);    //true
console.log("Teja" in d);   //false
console.log(typeof {});     //object

delete d.age;   
console.log(d);     //{ name: 'Teja', city: 'Hyd' }

let s = new Set([1, 2, 2, 3, 3]);
console.log(s);     //{1,2,3}
console.log(s.size);    //3
console.log(s.has(2));  //true