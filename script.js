const form = document.getElementById("loginForm");

function getFormvalue(event) {

    event.preventDefault();

    let fname = document.querySelector('[name="fname"]').value.trim();

    let lname = document.querySelector('[name="lname"]').value.trim();

    if (fname === "" || lname === "") {
        alert("Please enter both names");
        return;
    }

    alert(fname + " " + lname);

}

form.addEventListener("submit", getFormvalue);