document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let email = document.getElementById("email").value;
    let dob = document.getElementById("dob").value;
    let contact = document.getElementById("contact").value;
    let gender = document.querySelector('input[name="gender"]:checked');

    let message = document.getElementById("message");

    if (!firstName || !lastName || !email || !dob || !contact || !gender) {
        message.style.color = "red";
        message.innerText = "Please fill all the fields!";
        return;
    }

    if (contact.length < 10) {
        message.style.color = "red";
        message.innerText = "Contact number must be at least 10 digits!";
        return;
    }

    message.style.color = "green";
    message.innerText = "Registration Successful!";
});
