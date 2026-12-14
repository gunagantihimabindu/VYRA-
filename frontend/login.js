let loginForm=document.querySelector("#loginForm");
let phoneInput=document.querySelector("#phone");
let otpSection=document.querySelector("#otpSection");

let otpInputs=document.querySelectorAll(".otp-digit");
let displayPhone=document.querySelector("#displayPhone");

let editPhone=document.querySelector("#editPhone");
let verifyOtpBtn=document.querySelector("#verifyOtpBtn");
let resendOtpBtn=document.querySelector("#resendOtpBtn");

let timerElement=document.querySelector("#timer");

let countdown;
let timeLeft=30;

// send OTP button
loginForm.addEventListener("submit",function(event){
    event.preventDefault();
    let phone=phoneInput.value.trim();
    if(!/^[6-9][0-9]{9}$/.test(phone)){
        alert("Enter a valid mobile number!");
        return;
    }
    displayPhone.textContent="+91 "+phone;
    loginForm.style.display="none";
    otpSection.style.display="block";
    startTimer();
});
// OTP input movement
otpInputs.forEach(function(input,index){

    input.addEventListener("input",function(){
        this.value=this.value.replace(/[^0-9]/g,"");
        if(this.value && index<otpInputs.length-1){
            otpInputs[index+1].focus();
        }
    });
    input.addEventListener("keydown",function(event){
        if(event.key==="Backspace" && !this.value && index>0){
            otpInputs[index-1].focus();
        }
    });
});
// Countdown timer
function startTimer(){
    clearInterval(countdown);
    timeLeft=30;
    resendOtpBtn.disabled=true;
    updateTimer();
    
    countdown=setInterval(function(){
        timeLeft--;
        updateTimer();
        if(timeLeft<=0){
            clearInterval(countdown);
            timerElement.textContent="00:00";
            resendOtpBtn.disabled=false;
        }
    },1000)
}

function updateTimer(){
    let seconds=timeLeft<10 ? "0" +timeLeft :timeLeft;
    timerElement.textContent="00:"+seconds;
}

// edit phone
editPhone.addEventListener("click",function(){
    clearInterval(countdown);
    otpSection.style.display="none";
    loginForm.style.display="block";
    otpInputs.forEach(input => input.value="");
})
// resend otp
resendOtpBtn.addEventListener("click",function(){
    otpInputs.forEach(input => input.value="");
    otpInputs[0].focus();
    alert("otp resend requested.");
    startTimer();
});
// verify otp
verifyOtpBtn.addEventListener("click",function(){
    let enteredOtp="";
    otpInputs.forEach(function(input){
        enteredOtp+=input.value;
    });
    if(!/^[0-9]{6}$/.test(enteredOtp)){
        alert("enter a valid otp");
        return;
    }
    alert("otp entered successfully");
})















