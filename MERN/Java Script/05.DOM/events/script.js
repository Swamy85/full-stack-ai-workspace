const button=document.querySelector("#btn");
const title=document.querySelector("#title");
const username=document.querySelector("#username");

button.addEventListener("click",(event)=>{
    console.log("Event",event.type);
    console.log("Target",event.target);
    title.textContent ="Button clicked!";
})

username.addEventListener("input",(event)=>{
    console.log("Value:",event.target.value);
})