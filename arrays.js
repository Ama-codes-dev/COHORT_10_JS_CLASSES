// Arrays is a variable that can hold many value at the same time

let students = ["Ada", "Bayo", "Chisom", "Emeka", "David"]
//using Indexing
console.log(students[0])
console.log(students[2])
console.log(students[4])
// to get how many items are in a arrays
console.log(students.length)
//to get the last items in an array
console.log(students[students.length-1])

//Array Methods
//Methods in javascript are inbuilt use to manipulate arrays
// .Push() method: this method adds an item at the end of an array 
students.push("Femi")
console.log(students)
// .pop() method: this method remove the last item from an array
students.pop()
console.log(students)
//.shift() method: this method removes the first item from an array 
students.shift()
console.log(students)
//.unshift (method): this method adds an item at the beginning of an array
students.unshift("Noel")
console.log(students)

//Higher order array methods 
//foreach methods
let fruits =["Mango","Orange","Banana", "Pawpaw"]
//Print each fruit
fruits.forEach(function (fruit) {
console.log("I love " + fruit);
});

fruits.forEach( (fruit) => {
console.log("I like " + fruit);
});

let arrOfNums = [1, 2, 3, 4, 5, 6];
arrOfNums.forEach((num) =>{
    console.log(num * 2);
})


//Map methods creates a new array containing the changes
let doubledNums = arrOfNums.map((num) =>{
    return num * 2;
})
console.log(doubledNums)

let prices = [500, 1200, 800, 3000];
//Add 10% VAT to every price
let pricesWithVAT = prices.map(function(price){
    return price * 1.1
});
console.log(prices);
console.log(pricesWithVAT)

//filter method return only an/all items that passes a condition

let arrayOfScore = [22, 45, 79, 90, 34, 67, 88, 92, 35, 70 ];
const passingScores = arrayOfScore.filter(function(score){
    return score >= 70
})
console.log(passingScores)

const fallingScores = arrayOfScore.filter((score) => score < 70);
console.log(fallingScores)

// find method will one return the first item that makes the conditions but if the condition does not match any it returns undefined
 let topStudent = arrayOfScore.find(s => s > 70)
 console.log(topStudent);

// Findindex method will return the first index position that matches item condition but if the condition does not match any it returns -1

  let topstudent = arrayOfScore.findIndex(s => s > 70)
 console.log(topstudent);