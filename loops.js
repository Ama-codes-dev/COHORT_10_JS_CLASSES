//For Loops


for (let i = 1; i <=5; i++){
    console.log("count:" + i )
}

for(let x = 0; x <= 12; x++){
    console.log(x)
}

for(let y = 0; y <= 20; y++){
    console.log(`2 times ${y} =${y* 2}`);
}

for(let z = 0; z <=10; z++){
    console.log(z)
}

let arraysofName =["Esther", "John", "Titi", "Josh"]
//console.log(arraysofName[0]);
//console.log(arraysofName[1]);
//console.log(arraysofName[2]);
//console.log(arraysofName[3]);
//console.log(arraysofName.length);


for(names = 0; names < arraysofName.length; names++){
    console.log(arraysofName[names])
}

let arraysofItems = ["Rice", "Beans", "Garri", "Yam"]
for(items = 0; items < arraysofItems.length; items++){
    console.log(`I need ${arraysofItems[items]}`)
}


// While Loops
let attempts = 0
while(attempts < 3) {
    console.log("Attempt Number: "+ (attempts + 1));
    attempts++;
}

let number = 1
while(number <= 5){
    console.log(number);
    number++;
}


let num = 10
while(num >= 0){
    console.log(num);
    num--;
}

let count = 1
while(count <= 12){
    console.log(` 5 x ${count} = ${5 * count}` );
    count++;
}


let students = ["Esther", "John", "Titi", "Josh", "Mary"]
let i = 0
while(i < students.length){
    console.log(students[i]);
    i++;
}

//Practical

for(let y = 0; y <= 45; y++){
    console.log(y)
}


let namesOfboys = ["Femi", "Johnson", "Raymond", "Rejoice", "Ethan", "Emmaunel"]
for(names = 0; names < namesOfboys.length; names++ ){
    console.log(namesOfboys[names])
}


for(let m = 0; m <= 30; m++){
    console.log(`4 x ${m} = ${m * 4}`);
}
