const btnAdd =document.querySelector(".btn-add");
const taskList=document.querySelector(".task-list");
const btnClose=document.querySelector(".btn-close");
const notIf=document.querySelector(".notif");
const tasks=document.querySelectorAll(".task-list >li");
const input= document.getElementById("task-name");

// ***************************************my functions****************************************

function  addTask(value){
    
    const liEl=`<li> ${value}  <button class="btn-close">✖</button></li>`;
    taskList.insertAdjacentHTML("beforeend",liEl);
};

 function notification (){
    const tasks=document.querySelectorAll(".task-list >li");
    notIf.style.display= tasks.length>0 ?"none" : "block";
};

// ***************************************my events********************************************

document.body.addEventListener("click", function(event){
    console.log(event);
    if(event.target.classList[0]==="btn-close") {
        event.target.parentElement.remove();
        notification();
    };
})

btnAdd.addEventListener("click", function () {
    let value=input.value;
    if(value==""){
       alert("insert your task name");}
    
   else{
        addTask(value);
        input.value="";
        notification();}
});

input.addEventListener("keyup",function(event){
    console.log("دکمه کیبورد را زده اید",event);
    if(event.key==="Enter"){
        addTask(input.value);
        input.value="";
    }
})










