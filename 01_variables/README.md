# What is javascript ?
-- javascript ia programming language mainly used to make websites interactive and dynamic

# what is variable ?
-- variable is a named reference used to store and access data in a program

-- javascript provides three different keywords to declare variables
  * var
  * let
  * const

1. var :
-- var is the older way of declaring variables ib javascript

example :
    var age = 23 ;
    console.log(age);
output :
    23

-- the important things about the var is that we can redeclare and reassingn it 

example :
    var age = 23;
    var age = 25; #redeclaration
    age = 30;     #reassignment
    console.log(age);
output :
    30

2. let :
-- let is used when you want to create a variable whose value can change

example :
    let age = 23;
    age = 25
    console.log(age)
output :
    25

-- we can reassign a let variable but we cannot redeclare it in the same scope

example :
    let age = 23 ;
    let age = 25; #Error

-- let has block scope , it is accessible inside the blocks {} where it was declare

example :
    {
        let age = 23;
        console.log(age);
    }
    console.log(age); #Error

3. const :
-- const is used when we don't want to reassign a variable

example :
    const country = "India";
    console.log(country);
output :
    India

-- we cannot reassign and redeclare a const variable in the same scope

example :
    const country = "India";
    country = "Japan"; #Error


# variable rules :
1. Names can use letters, digits, _ and $.
2. They can't start with a digit.
3. No spaces or hyphens.
4. Names are case-sensitive.
5. Keywords like class, for, return and const can't be used.
6. Declare with let, const or var.
7. const needs a value immediately and can't be reassigned.
8. let and const can't be redeclared in the same scope.