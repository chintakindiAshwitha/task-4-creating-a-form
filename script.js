
document.getElementById("jobForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let error = document.getElementById("error");

    error.innerHTML = "";

    if(name === "" || email === "" || phone === "" || message === ""){
        error.innerHTML = "All fields are required";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        error.innerHTML = "Enter a valid email";
        return;
    }

    if(phone.length !== 10 || isNaN(phone)){
        error.innerHTML = "Enter a valid 10-digit phone number";
        return;
    }

    alert("Form Submitted Successfully!");

});