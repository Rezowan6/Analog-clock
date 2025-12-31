const numberHours = document.querySelector(".number_hours");
const barSeconds = document.querySelector(".bar_seconds");
const wrapper = document.querySelector(".wrapper");
const addBtn = document.getElementById("addBtn");
const DeleteBtn = document.getElementById("DeleteBtn");

const numberElements = [];
const barElements = [];

// create number hours
for(let i=1; i<=12;i++){
    numberElements.push(
        `<span style="--index:${i}"><p>${i}</p></span>`
    );
}
numberHours.insertAdjacentHTML("afterbegin",numberElements.join(""));

// create bar seconds
for(let i = 1; i <= 60; i++){
    barElements.push(
        `<span style="--index:${i}"><p></p></span>`
    );
}
barSeconds.insertAdjacentHTML("afterbegin",barElements.join(""));

// select clock hands
const handHours = document.querySelector(".hand.hours");
const handMinutes = document.querySelector(".hand.minutes");
const handSeconds = document.querySelector(".hand.seconds");

// function to get current time
function getCurrentTime(){
    let date = new Date();
    let currentHours = date.getHours();
    let currentMinutes = date.getMinutes();
    let currentSeconds = date.getSeconds();

    handSeconds.style.transform = `rotate(${currentSeconds * 6}deg)`;
    handMinutes.style.transform = `rotate(${currentMinutes * 6}deg)`;
    handHours.style.transform = `rotate(${currentHours * 30 + currentMinutes/2}deg)`;
}

// add multipleColor class and start clock on button click
addBtn.addEventListener("click", ()=>{
    wrapper.classList.add("multipleColor");
    // call getCurrentTime every second
    setInterval(getCurrentTime,1000);
});
DeleteBtn.addEventListener("click",()=>{
    wrapper.classList.remove("multipleColor")
})
setInterval(getCurrentTime,1000);

// initialize clock immediately
getCurrentTime();


