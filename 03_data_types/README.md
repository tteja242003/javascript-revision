# JavaScript Data Types

## What is a data type?
-- A data type tells JavaScript what kind of value a variable is storing.

## How to check the type?
-- Use the `typeof` operator.

example :
```javascript
console.log(typeof 10);
console.log(typeof "hello");
```
output :
```
number
string
```

## Dynamic typing
-- JavaScript decides the type from the value. You do not need to write the type.
-- The same variable can hold a different type later.

example :
```javascript
let x = 10;
console.log(typeof x);
x = "hi";
console.log(typeof x);
```
output :
```
number
string
```

---

## Primitive vs Non-Primitive

| | Primitive | Non-Primitive |
|---|-----------|---------------|
| Meaning | Holds one single value | Holds many values together |
| JavaScript types | `number`, `string`, `boolean`, `undefined`, `null`, `bigint`, `symbol` | `object` (arrays, functions, Set, Map, Date are all objects) |
| Real life | One egg | Egg tray |
| Example | `let x = 10;` | `let x = [10, 20, 30];` |

official count : JavaScript has 8 types. 7 are primitive and 1 is `object`.

rules :
1. `Array`, `Set` and `Map` are not separate types. They are built-in objects.
2. `typeof []`, `typeof {}` and `typeof new Set()` all give `"object"`.
3. To check an array, use `Array.isArray(a)`.

---

## 1. Primitive Data Types

| Type | Meaning | Example |
|------|---------|---------|
| `number` | Any number, whole or decimal | `10`, `3.14`, `-5` |
| `string` | Text | `"hello"`, `'hi'`, `` `hey` `` |
| `boolean` | `true` or `false` | `true` |
| `undefined` | A variable that has no value yet | `let a;` |
| `null` | An empty value that you set on purpose | `let b = null;` |
| `bigint` | Very big whole numbers | `10n` |
| `symbol` | A unique value (rarely used) | `Symbol("id")` |

rules :
1. JavaScript has one `number` type for whole numbers and decimals. Python has `int` and `float`.
2. `undefined` means no value was given yet. `null` means empty on purpose.
3. `typeof null` gives `"object"`. This is an old bug in JavaScript.
4. `typeof NaN` gives `"number"`. `NaN` means "Not a Number", but it is still a number type.
5. Floats are slightly inexact. `0.1 + 0.2` gives `0.30000000000000004`.
6. `Number("abc")` gives `NaN`. It does not crash.
7. `Boolean("false")` gives `true`, because any non-empty string is truthy.
8. A `bigint` ends with `n`, like `10n`.
9. Backticks allow values inside text: `` `Age: ${age}` ``.

example :
```javascript
console.log(typeof 10);
console.log(typeof "10");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 10n);
console.log(typeof NaN);
console.log(0.1 + 0.2 === 0.3);
console.log(Number("42") + 1);
console.log(Number("abc"));
console.log(Boolean("false"));

let a;
console.log(a);
```
output :
```
number
string
boolean
undefined
object
bigint
number
false
43
NaN
true
undefined
```

---

## 2. String
-- A string is text inside quotes or backticks. Each character has an index.

```
 j  a  v  a  s  c  r  i  p  t
 0  1  2  3  4  5  6  7  8  9
```

### Indexing and slicing (s = "javascript")

| Code | Meaning | Result |
|------|---------|--------|
| `s[0]` | First character | `j` |
| `s.at(-1)` | Last character | `t` |
| `s.slice(0, 4)` | Index 0 up to (not including) 4 | `java` |
| `s.slice(4)` | From index 4 to the end | `script` |
| `s.slice(-3)` | Last 3 characters | `ipt` |
| `s.length` | Number of characters (no brackets) | `10` |

### Common methods

| Method | Meaning | Example | Result |
|--------|---------|---------|--------|
| `.toUpperCase()` | All capital letters | `"hi".toUpperCase()` | `"HI"` |
| `.toLowerCase()` | All small letters | `"HI".toLowerCase()` | `"hi"` |
| `.trim()` | Remove spaces at both ends | `" hi ".trim()` | `"hi"` |
| `.split(",")` | Break into an array | `"a,b".split(",")` | `["a", "b"]` |
| `.replace(a, b)` | Replace the first match | `"aa".replace("a", "b")` | `"ba"` |
| `.replaceAll(a, b)` | Replace every match | `"aa".replaceAll("a", "b")` | `"bb"` |
| `.indexOf(x)` | Index of first match (`-1` if none) | `"hello".indexOf("l")` | `2` |
| `.includes(x)` | Is the text inside? | `"hello".includes("ell")` | `true` |
| `.startsWith(x)` | Starts with this text? | `"hello".startsWith("he")` | `true` |
| `.repeat(n)` | Repeat the string | `"hi".repeat(3)` | `"hihihi"` |

joining strings :
1. `+` joins. `"Hi " + "Teja"` gives `"Hi Teja"`.
2. Template literal (like Python f-string): `` `My age is ${age}` ``.

rules :
1. `s[-1]` does not work. It gives `undefined`. Use `s.at(-1)`.
2. There is no `s[::-1]`. To reverse: `s.split("").reverse().join("")`.
3. `length` is a property. Write `s.length`, not `len(s)`.
4. `*` does not repeat strings. Use `.repeat(3)`. `"hi" * 3` gives `NaN`.
5. `.replace()` changes only the first match. Use `.replaceAll()` for all.
6. `"age " + 23` gives `"age 23"`. Python gives a `TypeError`.
7. Strings are immutable. You cannot change one character.
8. Methods do not change the original. Save the result: `s = s.toUpperCase()`.
9. `.slice()` does not give an error for a big range. `"hi".slice(0, 100)` gives `"hi"`.

example :
```javascript
let s = "javascript";

console.log(s[0]);
console.log(s[-1]);
console.log(s.at(-1));
console.log(s.slice(0, 4));
console.log(s.length);
console.log("a,b,c".split(","));
console.log("hi".repeat(3));
console.log("  hello  ".trim());
console.log("banana".replace("a", "o"));
console.log(s.indexOf("z"));
```
output :
```
j
undefined
t
java
10
[ 'a', 'b', 'c' ]
hihihi
hello
bonana
-1
```

---

## 3. Array
-- An array holds many values in order. It is written with `[ ]`. It is like a Python list. JavaScript has no tuple, so arrays do both jobs.

example :
```javascript
let a = [10, 20, 30];
```

### Array methods (a = [1, 2, 3])

| Method | Meaning | Example | a becomes |
|--------|---------|---------|-----------|
| `.push(x)` | Add at the end | `a.push(4)` | `[1, 2, 3, 4]` |
| `.pop()` | Remove and return the last item | `a.pop()` | `[1, 2]` |
| `.unshift(x)` | Add at the start | `a.unshift(0)` | `[0, 1, 2, 3]` |
| `.shift()` | Remove and return the first item | `a.shift()` | `[2, 3]` |
| `.splice(i, n, ...items)` | At index i, remove n items, then add items | `a.splice(1, 0, 9)` | `[1, 9, 2, 3]` |
| `.reverse()` | Reverse in place | `a.reverse()` | `[3, 2, 1]` |
| `.sort()` | Sort in place | `[3, 1, 2].sort()` | `[1, 2, 3]` |
| `.indexOf(x)` | Index of the first match (`-1` if none) | `a.indexOf(3)` | gives `2` |
| `.includes(x)` | Is the value inside? | `a.includes(2)` | gives `true` |
| `.join("-")` | Join into a string | `a.join("-")` | gives `"1-2-3"` |
| `.slice(i, j)` | Copy from i up to (not including) j | `a.slice(0, 2)` | gives `[1, 2]` |
| `.concat(b)` | Join arrays into a new one | `[1].concat([2])` | gives `[1, 2]` |

### Python list vs JavaScript array

| Task | Python | JavaScript |
|------|--------|------------|
| Add at end | `a.append(x)` | `a.push(x)` |
| Insert at index | `a.insert(i, x)` | `a.splice(i, 0, x)` |
| Remove by value | `a.remove(x)` | `a.splice(a.indexOf(x), 1)` |
| Remove last | `a.pop()` | `a.pop()` |
| Length | `len(a)` | `a.length` |
| Last item | `a[-1]` | `a.at(-1)` |
| Check value | `x in a` | `a.includes(x)` |

rules :
1. `a[-1]` gives `undefined`. Use `a.at(-1)`.
2. `.push()` returns the new length. `.pop()` returns the removed item.
3. `.splice()` changes the original array. `.slice()` makes a copy and leaves the original alone.
4. `.splice(1, 0, 15)` adds a value. It does not replace anything.
5. `.sort()` with no argument sorts as strings. `[10, 9, 1].sort()` gives `[1, 10, 9]`. For numbers, use `.sort((x, y) => x - y)`.
6. `.reverse()` and `.sort()` change the original array.
7. `typeof []` gives `"object"`. Use `Array.isArray(a)`.
8. Copy trap: `let b = a` does not make a copy. Both names point to the same array. Use `[...a]` or `a.slice()`.
9. An array can hold different types: `[1, "hi", true, [2, 3]]`.

example :
```javascript
let a = [10, 20, 30];
a.push(40);
console.log(a);

a.splice(1, 0, 15);
console.log(a);

a.splice(a.indexOf(20), 1);
console.log(a);

console.log(a.pop());
console.log(a);

console.log(a.at(-1));
console.log(a[-1]);
console.log(a.slice().reverse());
console.log(a.length);
console.log(typeof a);
console.log(Array.isArray(a));
console.log([10, 9, 1].sort());
```
output :
```
[ 10, 20, 30, 40 ]
[ 10, 15, 20, 30, 40 ]
[ 10, 15, 30, 40 ]
40
[ 10, 15, 30 ]
30
undefined
[ 30, 15, 10 ]
3
object
true
[ 1, 10, 9 ]
```

tip : when code changes an array many times, write the array after every line. It stops one mistake from carrying to the next lines.

---

## 4. Object
-- An object stores key and value pairs. It is like a Python dictionary. It is written with `{ }`.

example :
```javascript
let student = { name: "Teja", age: 23 };
```

| Code | Meaning | Result |
|------|---------|--------|
| `student.name` | Get value (dot style) | `"Teja"` |
| `student["name"]` | Get value (bracket style) | `"Teja"` |
| `student.city` | Missing key | `undefined` |
| `student.city ?? "NA"` | Missing key with a default | `"NA"` |
| `student.city = "Hyd"` | Add a new pair (or change an old one) | pair added |
| `delete student.age` | Remove a pair | pair removed |
| `"age" in student` | Does the key exist? | `true` |
| `Object.keys(student)` | All keys | `["name", "age"]` |
| `Object.values(student)` | All values | `["Teja", 23]` |
| `Object.entries(student)` | All `[key, value]` pairs | `[["name", "Teja"], ["age", 23]]` |
| `Object.keys(student).length` | Number of pairs | `2` |

rules :
1. A missing key gives `undefined`. It does not give an error like Python.
2. There is no `len()` for objects. Use `Object.keys(obj).length`.
3. Use `delete obj.key` where Python uses `d.pop("key")`.
4. Keys are always strings (or symbols). `obj[1]` is the same as `obj["1"]`.
5. Use the bracket style when the key is in a variable: `obj[key]`.
6. A repeated key keeps the last value. `{ a: 1, a: 2 }` gives `{ a: 2 }`.
7. `in` checks keys, not values. `"Teja" in student` is `false`.
8. `typeof {}` gives `"object"`.
9. A `const` object can still change inside. Only the name cannot be reassigned.
10. Objects are compared by reference. `{} === {}` is `false`.
11. Copy an object with `{ ...student }`. `let b = a` makes both names point to the same object.
12. Use `?.` to avoid an error on a missing inner value. `student.address?.city` gives `undefined`.

example :
```javascript
let d = { name: "Teja", age: 23 };
d.city = "Hyd";
console.log(d);

console.log(d.name);
console.log(d.salary);
console.log(d.salary ?? 0);
console.log(Object.keys(d).length);
console.log("age" in d);
console.log("Teja" in d);
console.log(typeof {});

delete d.age;
console.log(d);
```
output :
```
{ name: 'Teja', age: 23, city: 'Hyd' }
Teja
undefined
0
3
true
false
object
{ name: 'Teja', city: 'Hyd' }
```

---

## 5. Set
-- A set holds unique values. It is made with `new Set()`. A set is an object, not a separate type.

example :
```javascript
let s = new Set([1, 2, 2, 3]);
```

| Code | Meaning | Example |
|------|---------|---------|
| `.add(x)` | Add a value | `s.add(4)` |
| `.delete(x)` | Remove a value | `s.delete(4)` |
| `.has(x)` | Is the value inside? | `s.has(2)` gives `true` |
| `.size` | Number of values (no brackets) | `s.size` gives `3` |
| `[...s]` | Turn into an array | `[1, 2, 3]` |

rules :
1. Duplicates are removed automatically.
2. A set has no index, so `s[0]` gives `undefined`.
3. JavaScript sets have no `&`, `|` or `-` like Python. Use filter: `[...a].filter(x => b.has(x))` gives the common values.
4. Remove duplicates from an array: `[...new Set([1, 1, 2])]` gives `[1, 2]`.

example :
```javascript
let s = new Set([1, 2, 2, 3, 3]);
console.log(s);
console.log(s.size);
console.log(s.has(2));
```
output :
```
Set(3) { 1, 2, 3 }
3
true
```

---

## 6. Map
-- A `Map` is like an object, but the keys can be any type (numbers, arrays, even objects). It remembers insertion order. A map is an object, not a separate type.

example :
```javascript
let m = new Map();
m.set("a", 1);
console.log(m.get("a"));
console.log(m.has("a"));
console.log(m.size);
```
output :
```
1
true
1
```

tip : for simple key and value data, a normal object is enough.

---

## 7. Type Conversion

### Explicit conversion (you convert on purpose)

| Function | Example | Result |
|----------|---------|--------|
| `Number()` | `Number("42")` | `42` |
| `parseInt()` | `parseInt("42px")` | `42` |
| `parseFloat()` | `parseFloat("3.5abc")` | `3.5` |
| `String()` | `String(10)` | `"10"` |
| `Boolean()` | `Boolean(0)` | `false` |
| `Array.from()` | `Array.from("abc")` | `["a", "b", "c"]` |
| `[...x]` | `[..."abc"]` | `["a", "b", "c"]` |

rules :
1. `Number("abc")` gives `NaN`. Python gives a `ValueError`.
2. `Number("")` gives `0`. `Number(null)` gives `0`. `Number(undefined)` gives `NaN`.
3. `Number(true)` gives `1` and `Number(false)` gives `0`.
4. `parseInt()` reads digits from the left and stops at the first wrong character. `parseInt("42px")` gives `42`, but `Number("42px")` gives `NaN`.
5. `parseInt(3.9)` gives `3`. It cuts the decimal.
6. Falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy, including `"false"`, `[]` and `{}`.

### Implicit conversion (JavaScript converts for you)

| Code | Result | Why |
|------|--------|-----|
| `"5" + 3` | `"53"` | `+` with a string joins |
| `"5" - 3` | `2` | `-` makes numbers |
| `"5" * "2"` | `10` | `*` makes numbers |
| `true + 1` | `2` | `true` becomes `1` |
| `[] + []` | `""` | Both arrays become empty strings |
| `null + 1` | `1` | `null` becomes `0` |
| `undefined + 1` | `NaN` | `undefined` becomes `NaN` |
| `"5" == 5` | `true` | `==` converts the types first |

note : Python does not convert types for you. `"5" + 3` gives a `TypeError` in Python, but `"53"` in JavaScript. This is why we use `===`.

example :
```javascript
console.log(Number("42") + Number("8"));
console.log(String(42) + 8);
console.log(parseInt("42px"));
console.log(Number("42px"));
console.log(Number(""));
console.log(Number(true));
console.log([..."abc"]);
console.log([...new Set([1, 1, 2, 2])]);
console.log(Boolean([]));
console.log("5" * "2");
console.log(null + 1);
```
output :
```
50
428
42
NaN
0
1
[ 'a', 'b', 'c' ]
[ 1, 2 ]
true
10
1
```

---

## 8. Value vs Reference

| | Primitives | Objects (object, array, Set, Map) |
|---|-----------|-----------------------------------|
| Stored as | The value itself | A reference (an address) |
| `let b = a` | `b` gets a copy | `b` points to the same object |
| Change `b` | `a` is not affected | `a` also changes |
| `===` compares | The values | The references |

example :
```javascript
let a = [1, 2];
let b = a;
b.push(3);
console.log(a);

let x = 5;
let y = x;
y += 1;
console.log(x, y);

console.log({} === {});
```
output :
```
[ 1, 2, 3 ]
5 6
false
```

making a real copy :
1. Array: `[...a]` or `a.slice()`
2. Object: `{ ...obj }`
3. These are shallow copies. Inner arrays and objects are still shared.
4. For a full copy, use `structuredClone(obj)`.

This is the same idea as mutable vs immutable in Python.

---

## Python vs JavaScript

| Topic | Python | JavaScript |
|-------|--------|------------|
| Check type | `type(x)` | `typeof x` |
| Numbers | `int`, `float` | `number` (one type) |
| No value | `None` | `null` and `undefined` |
| Boolean | `True`, `False` | `true`, `false` |
| List | `list` | `Array` |
| Tuple | `tuple` | No tuple (use array) |
| Dictionary | `dict` | `Object` (or `Map`) |
| Set | `set` | `Set` |
| Last item | `a[-1]` | `a.at(-1)` |
| Length | `len(a)` | `a.length` |
| Convert types for you? | No (`TypeError`) | Yes (coercion) |
| Empty list or dict is | falsy | truthy |

---

## Quick Summary

| Type | Brackets | Ordered | Duplicates | Can change |
|------|----------|---------|------------|------------|
| Array | `[ ]` | Yes | Yes | Yes |
| Object | `{ key: value }` | Yes (insertion order) | Keys must be unique | Yes |
| Set | `new Set()` | Yes (insertion order) | No | Yes |
| Map | `new Map()` | Yes (insertion order) | Keys must be unique | Yes |