//global scope is a variable that declared outside a function

let schoolFees; //Global scope
const payFees = ()=> {
    schoolFees = 5000
    return schoolFees
}
console.log(payFees())
console.log(`this is school fees ` + schoolFees)


//Local scope is a variable that declared inside a function

const payFees2 = () =>{
    let schoolfees2 = 5000 //Local scope
    return schoolfees2
}
console.log(payFees2())





