console.log("Hello World");

let name , age;
class Main{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

let user = {
    name: "Abhinav Yadav",
    isSingle: false,
    currGfCount: 5,
    print: function(){
        console.log(`${this.name} ki ${this.currGfCount} Bnadi hai `);
        console.log(this);
    }
};

console.log(this);

user.print();

function User(name, bodyCount, favPosition){
   this.name = name;
   this.favPosition = favPosition;
   this.bodyCount = bodyCount;
   return this;
}

let priyanshu = new User("Priyanshu", 3, "Doggy");
console.log(priyanshu);
// console.log(new this);

function multiplyByFive(num){
    return (num * 5);
}

multiplyByFive.power = 23;
multiplyByFive(5);
console.log(multiplyByFive.power)
console.log(multiplyByFive.prototype);