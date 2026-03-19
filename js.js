const numberCount = document.getElementById("numberChange");
const decreaseCount = document.getElementById("decreaseButton");
const increaseCount = document.getElementById("increaseButton");
const resetCount = document.getElementById("resetButton");

let count=0;

increaseCount.onclick =  function(){
    count++;
    numberCount.textContent=count;
}

decreaseCount.onclick =  function(){
    count--;
    numberCount.textContent=count;
}

resetCount.onclick =  function(){
    count=0;
    numberCount.textContent=count;
}