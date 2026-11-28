function outer(){
    let msg="hello";
    function inner(){
        console.log(msg);
    }
    return inner;

}
const greet=outer();
greet();




//create counter function
function createCounter(){
    let cnt=0;
    return function(){
        cnt++;
        console.log("Count:"+cnt);
        return cnt;
    }

}

const counter=createCounter();
counter();
counter();
counter();
