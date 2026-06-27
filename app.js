let num = 0;

let display = document.querySelector("#Number");
let btn1 = document.querySelector("#addBtn1");
let btn2 = document.querySelector("#addBtn2");
let reset = document.querySelector("#resetBtn");

display.value = num;

btn1.addEventListener("click", () => {
    num++;
    display.value = num;
});

btn2.addEventListener("click", () => {
    if (num > 0){
        num--;
        display.value = num;
    }
});

reset.addEventListener("click",()=>{

    display.classList.add("fly");

    setTimeout(()=>{
        num = 0;
        display.textContent = num;
        display.classList.remove("fly");
    },800);

});