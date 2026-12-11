const information = {
    name:"Theophilus",
    age: 35,
    department:"Frontend Development",
    isEnrolled: true,
    type: "UK Used"

};
console.log(information.age)
console.log(information["department"])
console.log(information)

const phone ={
    name: "Samsung",
    model: "Galaxy S22 Ultra",
    amount: 450000
}
//Add new property
phone.color = "Phantom Black"
console.log(phone.color)
//Update an existing property
phone.price = 500000
console.log(phone.price)
//Delete an property
delete phone.type;
console.log(phone.type)
console.log(phone)

//Spread and Rest
let profile ={
    name: "Ada",
    color: "Caramel",
    age: 23
}
//Copy and add new properties (Spread)
let updatedProfile ={
    ...profile,
    city:"Abuja"
}
console.log(updatedProfile)

//Rest
const{name, ...rest} ={
    name:"Henry",
    age: 40,
    city: "Lagos"

}
//console.log(name)
console.log(rest)

//Object Destructuring

let employee = {
    name: "Tunde Balogun",
    role: "Backend Developer",
    salary: 350000,
    city: "Lagos"
}
//Without Destructuring (long way) just destructuring without renaming
let name1 = employee.name;
let role1 = employee.role;
let salary1 = employee.salary;
let city1 = employee.city;
console.log(employee.name1)
console.log(employee.role1)
console.log(employee.salary1)
console.log(employee.city1)

//short way to destructuring
const { role, salary, city} = employee

// using destructuring to rename variables
const {name : fullname, role : jobRole} = employee 
console.log(fullname)
console.log(jobRole)
console.log(salary)