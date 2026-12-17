try{
    //try handles codes that might fail
    let result = 10 / 0
    console.log(result)
    undefinedFunction()
    console.log("This line will not run. ")
}catch(error){
    //catch runs if only something goes wrong
    console.log("An error occurred: " + error.message);
    console.log("Error name is: " + error.name);
    console.log("Error stack trace: " + error.stack);
}finally{
    console.log("Loading complete. Closing connection.")
    
}
console.log("The program continues here.")

//Custom Error are errors message that are created by yourself
function registerStudents(name,age){
    try{
        if (!name || name .trim() === ""){
            throw new Error ("Name cannot be empty!");
        }
        if(age < 16 || age > 60 ){
            throw new Error("Age must be between 16 and 60 .Got: " + age);
        }
        console.log("Students registered: " + name + ", Age: " + age);
    }catch (error){
        console.log("Registration failed: "  + error.message)

    }
}
registerStudents("Bola Okafor", 22)
registerStudents("", 12)
registerStudents("Remi", 12)