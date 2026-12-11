//This is a 'Function Declaration' because the keyword function was used also called Regular functions

// Functions without parameters and is also called a static function

function add (){
 let a = 10
 let b = 20
 let c = a + b
 console.log(c)
}
add()
//Functions with parameters 
function add2 (a, b){
    let c = a + b
    console.log(c)
}
add2(8, 4)

function username(name){
    console.log(`Hello ${name}`)
}
username("Benny")
username("Wealth")
username("Ayo")
username("Johnson")
username("Clara")

function sub(x, y){
    let z =x - y
    console.log(z)
}
sub(50, 35)

function div(x, y){
    let z =x / y
    console.log(z)
}
div(50, 25)


function mod(x, y){
    let z =x % y
    console.log(z)
}
mod(20, 3)

function mut(x, y){
    let z =x * y
    console.log(z)
}
mut(7, 8)


// functions with return

function greet(name){
    console.log(name)
    return `WELCOME TO OUR SITE DEAR ${name}`
}
console.log(greet("AMAKA"))
console.log(greet("UCHE"))
console.log(greet("PRECIOUS"))


function ageChecker(age){
    if (age>= 18){
        return"You be Egbon"
    }else
        return"You be small pikin"
}
console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(18))
console.log(ageChecker(24))


// This a 'Function Expression' because a variable is called first before the keyword function i.e a function is assigned to a variable
const greeting = function(name){
    return " HI " + name;
};
console.log(greeting("AMAKA"))
console.log(greeting("UCHE"))
console.log(greeting("PRECIOUS"))

