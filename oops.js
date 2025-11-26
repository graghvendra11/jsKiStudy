let user = function(name, bodyCount, favPosition){
    this.name = name;
    this.bodyCount = bodyCount;
    this.favPosition = function(){
        console.log(`${this.name} loves ${favPosition} style`)
    }
    return this;
};

let abhinav = new user("Abhinav Yadav", 2, "doggy");
let priyanshu = new user("Priyanshu Giri", 5, "cowGirl");

user.prototype.increaeBodyCount = function(){
    this.bodyCount++;
}
user.prototype.displayBodyCount = function(){
    console.log(`${this.name} has fucked ${this.bodyCount} girls`);
}

abhinav.displayBodyCount();
abhinav.increaeBodyCount();
abhinav.displayBodyCount();
abhinav.favPosition();