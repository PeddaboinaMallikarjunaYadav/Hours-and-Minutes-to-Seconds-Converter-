let hoursInputEl = document.getElementById("hoursInput");
let minutesInputEl = document.getElementById("minutesInput");
let convertBtnEl = document.getElementById("convertBtn");
let errorMsgEl = document.getElementById("errorMsg");
let timeInSecondsEl = document.getElementById("timeInSeconds");

function convertToSeconds(){
    if(hoursInputEl.value === ""){
        errorMsgEl.textContent = "Please Enter a valid Hour.";
    }else if(minutesInputEl.value === ""){
        errorMsgEl.textContent = "Please Enter a Valid Minutes.";
    }else{
        errorMsgEl.textContent = "";
        let timeInSecond = parseInt(hoursInputEl.value) * 3600 + parseInt(minutesInputEl.value) * 60;
        timeInSecondsEl.textContent = timeInSecond;
    }
}

convertBtnEl.addEventListener("click", convertToSeconds);