const form=document.querySelector("#loginform");
const username=document.querySelector("#username");
const msg=document.querySelector("#msg");

form.addEventListener("submit",(event)=>{
    event.preventDefault();//prevents page reload
    const name=username.value;
    //display result
    if(name.trim()===""){
        msg.textContent="Please enter your username";
        return;
    }
    msg.textContent=`Welcome, ${name}!`;
    console.log("Submitted user:",name);
})