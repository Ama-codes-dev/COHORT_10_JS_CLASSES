let students = [
    {
    name: "Christopher Faith",
    score : 95,
    department : "Accounting"
},

{
    name : "Omojola Vincent",
    score : 45,
    department : "Civil Engineering"
},

{
    name : "Akhimen Prudence",
    score : 80,
    department : "Industrial Engineering"
},

{
    name : "Eremah Theophilus",
    score : 55,
    department : "Mechanical Engineering"
},
{
    name : "Ikechukwu Blessing Amaka",
    score : 100,
    department :"Computer Science"
},
];


students.forEach(function(student){
if(student.score >= 50){
    console.log(student.name + "- Passed")
}else{
    console.log(student.name +  "- Failed")
}

});


for(i = 0; i < students.length; i++ ){
    console.log(students[i].name)
    console.log(students[i].score)
    console.log(students[i].department)
}


function calculateAverage(){
    let total = 0;
    let i = 0;
    while(i < students.length){
        total +=
        students[i].score;
        i++
    }
    let average = total / students.length;
    return `Average Score: ${average}` 

}
console.log(calculateAverage())


function displayStudent(studentName){
    let student = students.find((student) => {
        return student.name === studentName
    });
    if(student){
        console.log(`Name: ${student.name}`);
        console.log(`Score: ${student.score}`);
        console.log(`Department: ${student.department}`);
    }else{
         console.log("Student not found");
    }
}
displayStudent("Christopher Faith")


students.push({
    name: "Adebayo Femi",
    score: 65,
    department: "Microbiology"
})
console.log(students)


let passedStudents = students.filter(function(student){
    return student.score >= 50;
});
console.log(passedStudents)


let studentNames = students.map(function(student){
    return student.name;
});
console.log(studentNames)