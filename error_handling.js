try{
    //try handles codes that might fail
    let result = 10 / 0
    console.log(result)
    console.log("This line will not run. ")
}catch(error){
    //catch runs if only something goes wrong
    console.log("An error occurred: " + error.message)
}