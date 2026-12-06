communication = document.querySelector("#communication");
label_email = document.querySelector("label[for = 'email']");
input_email = document.querySelector("#email");
label_phone = document.querySelector("label[for = 'phone']");
label_phone.style.display = "none";
input_phone = document.querySelector("#phone");

communication.addEventListener("change", function(event) {
    var value = event.target.value;

    if (value === "phone") {
        label_phone.style.display = "block";
        input_phone.type = "tel";
        label_email.style.display = "none";
        input_email.type = "hidden";
    } else if (value === "email") {
        label_email.style.display = "block";
        label_email.style.type = "email";
        label_phone.style.display = "none";
        input_phone.type = "hidden";
    }
})