let age = 20
if(age <= 18) {
    console.log("you are an adult")
}else{
    console.log("you are a minor")
}

let score = 40;
if(score >= 70){
    console.log("Grade A")
}else if(score >= 60 && score < 70){
    console.log("Grade B")
}else if(score >= 50 && score < 60){
    console.log("Grade C")
}else{
    console.log("Grade F")
}

let signUpName = "Henry";
let signUpPassword = "123456789";
if(signUpName === "Henry" && signUpPassword === "123456789"){
    console.log(`welcome ${signUpName}`)//string literal
}else if(signUpName !== "Henry" || signUpPassword !== "123456789"){
    console.log("Invalid Password or Username")
}else {
    console.log("Invalid Credentials")
}

let voters = true;
let citizen = true;
if(voters && citizen){
    console.log("You are eligible to vote")
}else if(voters && citizen){
    console.log("Get your voters card")
}else if(voters && !citizen){
console.log("Get the right citizenship")
}else{
    console.log("You are not eligible to vote")
}

let gender = "male";

if(gender === "male"){
    console.log("You are a male")
}else if(gender === "female"){
    console.log("You are a female")
}else{
    console.log("you are trans")
}

