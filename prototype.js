let myName = "Raghvendra   ";

Object.prototype.trueLength = function(){
    let count = 0;
    for(let i = 0; i < this.length; i++){
        if(this[i] != ' ') count++;
    }
    return `The true length of this is ${count}`;
}

// console.log(myName.trueLength());


let user = function(name, age, gender){
    this.name = name;
    this.age = age;
    this.gender = gender;
    return this;
};

let abhinav = new user("Abhinav Yadav", 20, "M");


let DSA = function(howManyQuestionsSolve){
    this.howManyQuestionsSolve = howManyQuestionsSolve;
    return this;
}

abhinavDsa = new DSA(200);

let dataScience = function(isCourseFinished){
    this.isCourseFinished = isCourseFinished;
    return this;
}

abhinavDataScience = new dataScience(true);

// abhinav.__proto__ = abhinavDsa;
// abhinavDsa.__proto__ = abhinavDataScience;

Object.setPrototypeOf(abhinav, abhinavDsa);
Object.setPrototypeOf(abhinavDsa, abhinavDataScience);

console.table(abhinav.howManyQuestionsSolve);
console.table(abhinav.isCourseFinished);
console.log(abhinav);