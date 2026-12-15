console.log(true && false);     //false
console.log(0 || 5);            //5
console.log("" || "default");   //default
console.log(null ?? "fallback");    //fallback
console.log(0 ?? 10);           // 0
console.log([] && "yes");       //yes
console.log(!"hello");      //false
console.log(undefined && 10);   //undefined