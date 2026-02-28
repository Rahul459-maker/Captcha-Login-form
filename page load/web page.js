const form = document.getElementById("myForm");
const extraSection = document.getElementById("extraSection");
const captchaText = document.getElementById("captchaText");
const captchaInput = document.getElementById("captchaInput");

let step = 1;
let generatedCaptcha = "";
function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    try {

        if (step === 1) {
            generatedCaptcha = generateCaptcha();
            captchaText.textContent = generatedCaptcha;
            extraSection.classList.remove("hidden");
            step = 2;
        } 
        else {

            if (!captchaInput.value) {
                throw "Captcha cannot be empty";
            }

            if (captchaInput.value === generatedCaptcha) {
                alert("Submitted successfully");
            } else {
                throw "Invalid captcha";
            }
        }

    } catch (error) {
        alert(error);
    }
});