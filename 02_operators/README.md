# JavaScript Operators

## What is an operator?
-- An operator is a symbol that does an action on values.

## What is an operand?
-- An operand is the value the operator works on.

example :
```javascript
console.log(5 + 3);
```
output : `8`
(`+` is the operator, `5` and `3` are operands)

---

## 1. Arithmetic Operators
-- Used to do maths.

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `+` | Addition (also joins strings) | `7 + 3` | `10` |
| `-` | Subtraction | `7 - 3` | `4` |
| `*` | Multiplication | `7 * 3` | `21` |
| `/` | Division | `7 / 2` | `3.5` |
| `%` | Remainder | `7 % 2` | `1` |
| `**` | Power | `2 ** 3` | `8` |
| `++` | Increase by 1 | `x++` or `++x` | `x + 1` |
| `--` | Decrease by 1 | `x--` or `--x` | `x - 1` |

rules :
1. JavaScript has no `//` (floor division). Use `Math.floor(7 / 2)`, which gives `3`.
2. There is only one number type, so `10 / 5` gives `2` (not `2.0`).
3. `%` result takes the sign of the left side number. `-9 % 4` gives `-1`.
4. `+` with a string joins them. `"5" + 3` gives `"53"`.
5. `-`, `*`, `/` change strings to numbers. `"5" - 3` gives `2`.
6. Dividing by zero does not crash. `10 / 0` gives `Infinity`.
7. `x++` (postfix) gives the old value, then adds 1.
8. `++x` (prefix) adds 1 first, then gives the new value.

example :
```javascript
console.log(15 / 4);
console.log(15 % 4);
console.log(2 ** 5);
console.log(-9 % 4);
console.log("5" + 3);
console.log("5" - 3);
console.log(10 / 0);

let x = 5;
console.log(x++ + ++x);
```
output :
```
3.75
3
32
-1
53
2
Infinity
12
```

---

## 2. Comparison Operators
-- Used to compare two values. The result is always `true` or `false`.

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `==` | Equal (changes type first) | `5 == "5"` | `true` |
| `===` | Strict equal (value and type) | `5 === "5"` | `false` |
| `!=` | Not equal (changes type first) | `5 != "5"` | `false` |
| `!==` | Strict not equal | `5 !== "5"` | `true` |
| `>` | Greater than | `5 > 3` | `true` |
| `<` | Less than | `5 < 3` | `false` |
| `>=` | Greater than or equal to | `5 >= 5` | `true` |
| `<=` | Less than or equal to | `4 <= 3` | `false` |

rules :
1. `==` changes the type before comparing. `10 == "10"` is `true`.
2. `===` also checks the type. `10 === "10"` is `false`.
3. Always use `===` and `!==` in real code.
4. Chaining does not work like Python. `3 < 5 < 4` runs as `(3 < 5) < 4`, which is `true < 4`, then `1 < 4`, so it is `true`.
5. `null == undefined` is `true`, but `null === undefined` is `false`.
6. `NaN` is not equal to anything, even itself. `NaN === NaN` is `false`.
7. Strings are compared letter by letter using Unicode numbers. `"a" > "B"` is `true`.
8. Arrays and objects are compared by reference, not by content. `[1, 2] == [1, 2]` is `false`.
9. With `<` and `>`, strings are changed to numbers. `"10" > 9` is `true`.

example :
```javascript
console.log(10 == "10");
console.log(10 === "10");
console.log(3 < 5 < 4);
console.log("a" > "B");
console.log(null == undefined);
console.log(NaN === NaN);
console.log([1, 2] == [1, 2]);
console.log("10" > 9);
```
output :
```
true
false
true
true
true
false
false
true
```

---

## 3. Logical Operators
-- Used to join conditions.

| Operator | Meaning | Example | Result |
|----------|---------|---------|--------|
| `&&` | Both must be true | `true && false` | `false` |
| `\|\|` | At least one must be true | `true \|\| false` | `true` |
| `!` | Reverses the value | `!true` | `false` |
| `??` | Right side only if left is `null` or `undefined` | `null ?? "hi"` | `"hi"` |

rules :
1. Falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy.
2. Empty array `[]` and empty object `{}` are truthy (in Python they are falsy).
3. `||` returns the first truthy value (else the last one).
4. `&&` returns the first falsy value (else the last one).
5. `&&` and `||` return one of the values, not always `true` or `false`.
6. `??` keeps `0` and `""`, because they are not `null` or `undefined`.
7. Order of work: `!`, then `&&`, then `||`.
8. Short-circuit: JavaScript stops as soon as the answer is known.

`||` vs `??` :
```javascript
let count = 0;
console.log(count || 10);
console.log(count ?? 10);
```
output :
```
10
0
```

example :
```javascript
console.log(true && false);
console.log(0 || 5);
console.log("" || "default");
console.log(null ?? "fallback");
console.log(0 ?? 10);
console.log([] && "yes");
console.log(!"hello");
console.log(undefined && 10);
```
output :
```
false
5
default
fallback
0
yes
false
undefined
```

---

## 4. Assignment Operators
-- Used to store a value in a variable.

| Operator | Same as | Example (x = 10) | x becomes |
|----------|---------|------------------|-----------|
| `=` | assign | `x = 10` | `10` |
| `+=` | `x = x + 3` | `x += 3` | `13` |
| `-=` | `x = x - 3` | `x -= 3` | `7` |
| `*=` | `x = x * 3` | `x *= 3` | `30` |
| `/=` | `x = x / 4` | `x /= 4` | `2.5` |
| `%=` | `x = x % 3` | `x %= 3` | `1` |
| `**=` | `x = x ** 2` | `x **= 2` | `100` |
| `&&=` | `x = x && 5` | `x &&= 5` | `5` |
| `\|\|=` | `x = x \|\| 5` | `x \|\|= 5` | `10` (unchanged) |
| `??=` | `x = x ?? 5` | `x ??= 5` | `10` (unchanged) |

rules :
1. Variables need a keyword: `let` (can change) or `const` (cannot change).
2. A `const` variable cannot be reassigned. `x += 1` on a `const` gives an error.
3. No `//=` (JavaScript has no floor division).
4. No walrus `:=`. A normal `=` already gives back the value, so `let z = (y = 5)` works.
5. Swap two variables with brackets: `[a, b] = [b, a]`.
6. `||=` assigns when the left side is falsy.
7. `??=` assigns only when the left side is `null` or `undefined`.
8. `&&=` assigns only when the left side is truthy.

example :
```javascript
let x = 10;
x += 5;
console.log(x);
x %= 4;
console.log(x);
x **= 3;
console.log(x);
x /= 9;
console.log(x);

let a = 3, b = 8;
[a, b] = [b, a];
console.log(a, b);

let name = null;
name ??= "Guest";
console.log(name);

let count = 0;
count ||= 10;
console.log(count);

let y = 5;
let z = (y += 2);
console.log(z, y);
```
output :
```
15
3
27
3
8 3
Guest
10
7 7
```

---

## 5. Identity, Membership and Type Operators
-- JavaScript has no `is` and no Python style `in`, so these are used instead.

| Operator | Meaning | Example | Result |
|----------|---------|---------|--------|
| `===` | Same value and type (same reference for objects) | `a === b` | `true` or `false` |
| `!==` | Not the same | `a !== b` | `true` or `false` |
| `Object.is()` | Strict check, fixes `NaN` | `Object.is(NaN, NaN)` | `true` |
| `in` | Key (or index) exists | `"name" in obj` | `true` or `false` |
| `includes()` | Value exists in array or string | `[1, 2].includes(2)` | `true` |
| `typeof` | Gives the type as a string | `typeof 5` | `"number"` |
| `instanceof` | Object was made from a class | `[] instanceof Array` | `true` |

rules :
1. There is no `is` or `is not`. Use `===` and `!==`.
2. `in` on an object checks the keys, not the values.
3. `in` on an array checks the index, not the value. `2 in [10, 20, 30]` is `true`, `20 in [10, 20, 30]` is `false`.
4. To check a value in an array, use `.includes()`.
5. To check a substring, use `"hello".includes("ell")`.
6. To check values in an object, use `Object.values(obj).includes(value)`.
7. `typeof null` gives `"object"`. This is an old bug in JavaScript. Check null with `x === null`.

example :
```javascript
let a = [1, 2, 3];
let b = [1, 2, 3];
let c = a;

console.log(a === b);
console.log(a === c);
console.log(2 in a);
console.log(3 in a);
console.log(a.includes(3));
console.log("ell".includes("l"));

let d = { name: "Sam", age: 20 };
console.log("name" in d);
console.log("Sam" in d);
console.log(typeof 5);
console.log(typeof "5");
console.log(typeof null);
console.log(Object.is(NaN, NaN));
```
output :
```
false
true
true
false
true
true
true
false
number
string
object
true
```

Python vs JavaScript :

| Task | Python | JavaScript |
|------|--------|------------|
| Same object | `a is b` | `a === b` |
| Different object | `a is not b` | `a !== b` |
| Value in list | `3 in a` | `a.includes(3)` |
| Key in dictionary | `"name" in d` | `"name" in d` |
| Substring | `"ell" in "hello"` | `"hello".includes("ell")` |
| Check type | `type(x)` | `typeof x` |

---

## 6. Bitwise Operators
-- Work on the binary (0 and 1) form of numbers.

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `&` | AND | `6 & 3` | `2` |
| `\|` | OR | `6 \| 3` | `7` |
| `^` | XOR | `6 ^ 3` | `5` |
| `~` | NOT | `~6` | `-7` |
| `<<` | Left shift | `1 << 4` | `16` |
| `>>` | Right shift (keeps the sign) | `-20 >> 2` | `-5` |
| `>>>` | Unsigned right shift (fills with zeros) | `-1 >>> 0` | `4294967295` |

how it works (6 = 110, 3 = 011) :
```
&  -> 010 = 2   (1 only if both bits are 1)
|  -> 111 = 7   (1 if any bit is 1)
^  -> 101 = 5   (1 only if bits are different)
```

rules :
1. JavaScript changes numbers to 32-bit signed integers before bitwise work. Python has unlimited size.
2. `~x` is always `-(x + 1)`.
3. `x << n` is the same as `x * 2**n`.
4. `x >> n` keeps the sign, so negative numbers stay negative.
5. `>>>` fills with zeros, so the result is never negative.
6. Decimals are cut off first. `5.9 | 0` gives `5`.
7. Big numbers wrap around. `1 << 31` gives `-2147483648`.
8. Do not mix up `&` `|` with `&&` `||`.

example :
```javascript
console.log(6 & 3);
console.log(6 | 3);
console.log(6 ^ 3);
console.log(~6);
console.log(1 << 4);
console.log(-20 >> 2);
console.log(-1 >>> 0);
console.log(5.9 | 0);
```
output :
```
2
7
5
-7
16
-5
4294967295
5
```

---

## Operator Precedence (high to low)
1. `( )`
2. `++` `--` `!` `~` `typeof`
3. `**`
4. `*` `/` `%`
5. `+` `-`
6. `<<` `>>` `>>>`
7. `<` `>` `<=` `>=` `in` `instanceof`
8. `==` `!=` `===` `!==`
9. `&`
10. `^`
11. `|`
12. `&&`
13. `||` `??`
14. `=` `+=` `-=` and other assignment operators

tip : when you are not sure, use brackets `( )`. Do not mix `??` with `||` or `&&` without brackets, because JavaScript gives a syntax error.