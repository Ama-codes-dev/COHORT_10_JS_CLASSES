//Arrow Functions are the method way of writing functions in js, it is shorter and cleaner
//Arrow Functions (=>) replaces the keyword 'Functions'

const multiply3 =(a, b) => {return a * b};

/*Arrows functions with one parameter does not need the ()
const double = num => num * 2;
*/


//Arrows functions with one line it does not need the return value 
const oneline = (name) => `HI!!! ${name}`
console.log(multiply3(4, 5))
console.log(oneline("Samuel"))
console.log(double(4))


//Arrows functions with multi-line 
const grader = (score) =>{
    if(score >= 70){
        return "Grade A"
    }else if(score >= 50){
        return "Grade B"
    }else if(score >= 30){
        return "Grade C"
    }else {
        return "Grade F"
    }
}
console.log(grader(75))
console.log(grader(2))
console.log(grader(44))
console.log(grader(23))
