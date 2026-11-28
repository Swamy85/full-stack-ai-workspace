//condition1 ---- accepts a function  (or)
function process(callback){
    callback();
}

//condition2--- returns a function
function createGreeting(){
    return function(){
        console.log("Hello");
    }
}
const greet=createGreeting();
greet();



//discount calc
function discount(discPerc){
    return function(price){
        return price-(price*discPerc/100);
    }
}
//create a 10% disc
const disc=discount(25);
console.log(disc(1100));


