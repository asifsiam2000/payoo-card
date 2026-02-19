

document.getElementById('login-btn').addEventListener("click", function () {
    const input_number = document.getElementById('input-number');
    const contactNumber = input_number.value;
    console.log(contactNumber);

    const input_pin = document.getElementById('input-pin');
    const pin = input_pin.value;
    console.log(pin);

    if (contactNumber === '01851517634' && pin === '1234') {
        alert("login Successfull");
        // window.location.replace("/home.html");
        window.location.assign("home.html");
    }
    else {
        alert("login Failed");
        return;
    }
})
