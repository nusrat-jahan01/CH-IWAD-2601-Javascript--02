
let increment = document.querySelector("#increment");
let count = document.querySelector("#count");

increment.addEventListener("click", () => {
    if(parseInt(count.value) + 1 <= 15){
    count.value = parseInt(count.value) + 1;
    console.log(parseInt(count.value));
    } else {
       increment.style.cursor ="not-allowed";  
    }
    
});  


let Decrement = document.querySelector("#decrement");
let Count = document.querySelector("#count");

Decrement.addEventListener("click", () => {
    if (parseInt(Count.value) > 1) {
        Count.value = parseInt(Count.value) - 1;
        console.log(parseInt(Count.value));
    } 
    if (parseInt(Count.value) === 1) {
        Decrement.disabled = true;
        Decrement.style.cursor = "not-allowed";
    }
});
   
let countBox = document.querySelector("#count");

countBox.addEventListener("input", () => {
    countBox.value = countBox.value.replace(/[^0-9]/g, "");
    if (parseInt(countBox.value) > 15) {
        countBox.value = 15;
    }
});
