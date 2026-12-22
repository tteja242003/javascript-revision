# JavaScript Conditional Statements

## What is a conditional statement?
-- A conditional statement lets the program choose which code to run, based on a condition that is truthy or falsy.

---

## 1. if, else if, else

example :
```javascript
let age = 20;

if (age >= 18) {
    console.log("adult");
} else if (age >= 13) {
    console.log("teen");
} else {
    console.log("child");
}
```
output :
```
adult
```

| Keyword | Meaning |
|---------|---------|
| `if` | Runs its block if the condition is truthy |
| `else if` | Checked only if all earlier conditions were false |
| `else` | Runs if no earlier condition was true. It has no condition |

Python vs JavaScript :

| | Python | JavaScript |
|---|--------|------------|
| Condition | `if x > 5:` | `if (x > 5) {` |
| Block | Indentation | Curly braces `{ }` |
| Else if | `elif` | `else if` |
| And / or / not | `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| Chaining | `0 < x < 10` works | Does not work. Use `x > 0 && x < 10` |
| Equal check | `==` | Use `===` (strict) |

rules :
1. The condition must be inside round brackets `( )`.
2. JavaScript checks from top to bottom and runs only the first true block.
3. Separate `if` statements are checked on their own, so more than one can run.
4. Braces decide what is inside the block. Indentation is only for reading.
5. Braces are optional for one statement, but this causes bugs. Always use them.
6. `=` assigns and `===` compares. `if (x = 5)` gives no error. It assigns `5` and is always true.
7. `==` converts types first. `"5" == 5` is `true`. Prefer `===`.

no braces bug :
```javascript
let n = 1;
if (n > 3)
    console.log("A");
    console.log("B");
```
output :
```
B
```
why : only the first line belongs to the `if`. The second line always runs.

`if` + `else if` vs separate `if`s :
```javascript
let marks = 85;
if (marks >= 90) {
    console.log("A");
}
if (marks >= 80) {
    console.log("B");
}
if (marks >= 70) {
    console.log("C");
}
```
output :
```
B
C
```

---

## 2. Truthy and Falsy
-- JavaScript checks truthiness, so the condition does not need to be a boolean.

| Falsy values | Truthy values (surprising ones) |
|--------------|---------------------------------|
| `false`, `0`, `""`, `null`, `undefined`, `NaN` (also `-0` and `0n`) | `"0"`, `"false"`, `" "`, `[]`, `{}`, `-1`, `Infinity` |

rules :
1. Empty array `[]` and empty object `{}` are truthy. In Python they are falsy.
2. To check an empty array, use `if (arr.length === 0)`.
3. To check an empty object, use `Object.keys(obj).length === 0`.
4. `"0"` and `"false"` are non-empty strings, so they are truthy.

example :
```javascript
let x = "0";
if (x) {
    console.log("truthy");
} else {
    console.log("falsy");
}

let items = [];
if (items) {
    console.log("truthy");
} else {
    console.log("falsy");
}

let name = "";
if (name) {
    console.log("has name");
} else {
    console.log("empty");
}
```
output :
```
truthy
truthy
empty
```

---

## 3. Nested if
-- An `if` inside another `if`. The inner one is checked only when the outer one is true.

example :
```javascript
let age = 25;
let hasId = true;

if (age >= 18) {
    if (hasId) {
        console.log("entry allowed");
    } else {
        console.log("show your ID");
    }
} else {
    console.log("too young");
}
```
output :
```
entry allowed
```

tip : nested code can be shorter with `&&`:
```javascript
if (age >= 18 && hasId) {
    console.log("entry allowed");
}
```
Use nesting when each case needs a different message.

rules :
1. An `else` belongs to the nearest `if`, no matter how you indent it.
2. Avoid very deep nesting. Use `&&`, an early `return`, or `switch`.

dangling else example :
```javascript
let n = 5;
if (n > 3)
    if (n > 10)
        console.log("A");
    else
        console.log("B");
```
output :
```
B
```

early exit (guard clause) :
```javascript
function check(age) {
    if (age < 18) return "too young";
    return "welcome";
}
```

---

## 4. Combining Conditions

| Operator | Example | Meaning |
|----------|---------|---------|
| `&&` | `x > 0 && x < 10` | Both must be true |
| `\|\|` | `x < 0 \|\| x > 10` | At least one must be true |
| `!` | `!done` | Reverses the value |
| `includes()` | `[1, 2].includes(x)` | Value is inside an array |
| `in` | `"name" in obj` | Key exists in an object |
| `?.` | `user?.name` | Safe access. Gives `undefined` instead of an error |
| `??` | `count ?? 10` | Default only for `null` or `undefined` |

rules :
1. No chaining like Python. `0 < x < 10` runs as `(0 < x) < 10`, so `true < 10` is `1 < 10`, which is always true.
2. The `|| 2` trap is the same as Python. `x === 1 || 2` is always true because `2` is truthy.
3. `&&` and `||` short-circuit. `if (user && user.name)` never reads `.name` of `null`.
4. `||` gives the right side for any falsy value. `??` gives the right side only for `null` or `undefined`.
5. `null == undefined` is `true`, but `null === undefined` is `false`.
6. `x == null` is `true` for both `null` and `undefined`. This is the one useful case for `==`.
7. Put the most specific condition first. Check `marks >= 90` before `marks >= 80`.
8. `NaN` is never equal to anything. Use `Number.isNaN(x)`.

common bugs :
```javascript
let a = 3;
if (a === 1 || 2) {
    console.log("yes");
} else {
    console.log("no");
}

let c = 50;
if (0 < c < 10) {
    console.log("single digit");
} else {
    console.log("not single digit");
}
```
output :
```
yes
single digit
```

correct way :
```javascript
let b = 3;
if ([1, 2].includes(b)) {
    console.log("yes");
} else {
    console.log("no");
}

let d = 50;
if (d > 0 && d < 10) {
    console.log("single digit");
} else {
    console.log("not single digit");
}
```
output :
```
no
not single digit
```

more examples :
```javascript
let user = null;
console.log(user?.name);

let count = 0;
console.log(count ?? 10);
console.log(count || 10);

let v = null;
if (v == null) console.log("A");
if (v === undefined) console.log("B");
if (!v) console.log("C");
```
output :
```
undefined
0
10
A
C
```

---

## 5. Ternary Operator (One-Line if)

pattern : `condition ? value_if_true : value_if_false`

example :
```javascript
let age = 20;
console.log(age >= 18 ? "adult" : "minor");

let p = 4;
let q = 9;
let bigger = p > q ? p : q;
console.log(bigger);

let marks = 85;
let grade = marks >= 90 ? "A" : marks >= 80 ? "B" : "C";
console.log(grade);
```
output :
```
adult
9
B
```

rules :
1. The condition comes first. In Python it is in the middle (`a if condition else b`).
2. A ternary is an expression, so it gives a value. It can go inside `console.log(...)` or a template string: `` `You are ${age >= 18 ? "an adult" : "a minor"}` ``.
3. You can chain it, but keep it short or it becomes hard to read.

---

## 6. switch
-- `switch` compares one value against many `case` values. It is like Python's `match`, but simpler.

example :
```javascript
let day = 3;

switch (day) {
    case 1:
        console.log("Mon");
        break;
    case 2:
        console.log("Tue");
        break;
    case 3:
        console.log("Wed");
        break;
    default:
        console.log("Other");
}
```
output :
```
Wed
```

| Part | Meaning |
|------|---------|
| `switch (value)` | The value to check |
| `case x:` | Runs if `value === x` |
| `break` | Stops and leaves the `switch` |
| `default:` | Runs if no case matches (like `else`). It is optional |

### Fall-through
-- Without `break`, JavaScript keeps running the next cases too, even if they do not match, until it finds a `break` or reaches the end.

example :
```javascript
let x = 1;
switch (x) {
    case 1:
        console.log("one");
    case 2:
        console.log("two");
        break;
    case 3:
        console.log("three");
}
```
output :
```
one
two
```

### Grouping cases
-- Stack the cases with no `break` between them.

example :
```javascript
let color = "orange";
switch (color) {
    case "red":
    case "orange":
        console.log("warm");
        break;
    case "green":
    case "blue":
        console.log("cool");
        break;
    default:
        console.log("unknown");
}
```
output :
```
warm
```

### Python match vs JavaScript switch

| | Python `match` | JavaScript `switch` |
|---|----------------|---------------------|
| Fall-through | No | Yes, unless you write `break` |
| Compares with | Patterns | `===` (strict, so type matters) |
| Default case | `case _:` | `default:` |
| Group values | `case "a" \| "b":` | Stack the cases |
| Patterns, guards, shape matching | Yes | No, only exact values |

rules :
1. `switch` uses strict equality. `case 1:` does not match the string `"1"`.
2. Always end each case with `break` (or `return`), unless you want fall-through.
3. Put `default` last. If it is not last, it still needs a `break`.
4. If nothing matches and there is no `default`, nothing happens and there is no error.
5. A `case` takes a value, not a condition. For ranges, use `switch (true)` or just `if` and `else if`.
6. `let` and `const` inside a `case` share one scope for the whole `switch`. Wrap the case in braces: `case 1: { let a = 5; break; }`.

example :
```javascript
let v = "1";
switch (v) {
    case 1:
        console.log("number");
        break;
    case "1":
        console.log("string");
        break;
}

let n = 99;
switch (n) {
    case 1:
        console.log("one");
        break;
    case 2:
        console.log("two");
        break;
}
console.log("end");
```
output :
```
string
end
```

default in the middle :
```javascript
let m = 2;
switch (m) {
    default:
        console.log("default");
    case 1:
        console.log("one");
        break;
    case 3:
        console.log("three");
}
```
output :
```
default
one
```
why : no case matches `2`, so JavaScript jumps to `default`. It has no `break`, so it falls through into `case 1`.

switch (true) for ranges :
```javascript
let marks = 85;
switch (true) {
    case marks >= 90:
        console.log("A");
        break;
    case marks >= 80:
        console.log("B");
        break;
    default:
        console.log("C");
}
```
output :
```
B
```

---

## 7. Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| `if (x = 5)` | `=` assigns, and the condition is always true here | `if (x === 5)` |
| `if (x == "5")` | `==` converts types | `if (x === "5")` |
| `if (x === 1 \|\| 2)` | Always true | `if ([1, 2].includes(x))` |
| `if (0 < x < 10)` | Chaining does not work | `if (x > 0 && x < 10)` |
| `if (x === NaN)` | `NaN` is never equal to anything | `Number.isNaN(x)` |
| Missing `break` in `switch` | Fall-through | Add `break` |
| No braces on `if` | Only the first line is inside | Always use `{ }` |
| `if (arr)` to check for an empty array | `[]` is truthy | `if (arr.length)` |
| `if (str == 0)` | `"" == 0` is `true` | Use `===` |
| Reading a key of `null` | `TypeError` | `obj?.key` |
| Comparing strings that hold numbers | `"10" < "9"` is `true` (text order) | Convert first: `Number(a) < Number(b)` |

examples :
```javascript
let a = NaN;
if (a === NaN) {
    console.log("equal");
} else {
    console.log("not equal");
}

let y = 0;
if (y = 5) {
    console.log("yes", y);
} else {
    console.log("no");
}

console.log("10" < "9");
console.log("10" < 9);

let count = 0;
console.log(count ? "has" : "none");
let s = "false";
console.log(s ? "true" : "false");
```
output :
```
not equal
yes 5
true
false
none
true
```

tips :
1. Two strings compare letter by letter. A string and a number compare as numbers.
2. Use `typeof x === "string"` as a safe type check.
3. Use `||` for "any falsy value gets a default" and `??` for "only `null` or `undefined` gets a default".

---

## Python vs JavaScript

| Topic | Python | JavaScript |
|-------|--------|------------|
| If syntax | `if x > 5:` | `if (x > 5) {` |
| Else if | `elif` | `else if` |
| Blocks | Indentation | Curly braces |
| Ternary | `a if c else b` | `c ? a : b` |
| Switch | `match` and `case` | `switch` and `case` |
| Fall-through | No | Yes (needs `break`) |
| Default case | `case _:` | `default:` |
| Chaining `0 < x < 10` | Works | Does not work |
| Empty list or dict | falsy | truthy |
| Equality | `==` | `===` |
| Null check | `x is None` | `x === null` or `x == null` |

---

## Quick Summary

| Need | Use |
|------|-----|
| One choice | `if` |
| Two choices | `if` and `else` |
| Many choices | `if`, `else if`, `else` |
| Both conditions true | `&&` |
| Value in a group | `[...].includes(x)` |
| Choose a value in one line | `c ? a : b` |
| Many fixed values | `switch` |
| Safe access or default | `?.` and `??` |