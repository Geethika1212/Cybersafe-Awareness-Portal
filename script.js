let password =
document.getElementById("password");

if(password)
{
password.addEventListener("keyup", function(){

let p = password.value;
let strength =
document.getElementById("strength");

if(p.length < 6)
{
strength.innerHTML = "Weak 🔴";
}
else if(p.length < 10)
{
strength.innerHTML = "Medium 🟡";
}
else
{
strength.innerHTML = "Strong 🟢";
}

});
}

function showOTP()
{
document.getElementById("otpSection")
.style.display = "block";
}

function verifyOTP()
{
let otp =
document.getElementById("otp").value;

if(otp=="1234")
{
window.location="dashboard.html";
}
else
{
alert("Wrong OTP");
}
}

let completed = 0;

function completeModule(num)
{
completed++;

let percent = (completed/4)*100;

document.getElementById("bar")
.style.width = percent + "%";

localStorage.setItem(
"progress",
percent
);
}

function submitQuiz()
{
    let score = 0;

    let answers =
    document.querySelectorAll(
    'input[type="radio"]:checked'
    );

    answers.forEach(ans => {
        score += parseInt(ans.value);
    });

    localStorage.setItem("score", score);

    window.location = "result.html";
}
