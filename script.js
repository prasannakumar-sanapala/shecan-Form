const form = document.getElementById("form")

const success = document.getElementById("success")

form.addEventListener("submit", function(){

    const button = document.querySelector("button")

    button.innerHTML = "submitting..."

    button.style.opacity = "0.7"

    setTimeout(() => {

        button.innerHTML = "submit form"

        button.style.opacity = "1"

        success.innerHTML =
        "form submitted successfully"

    }, 2000)

})