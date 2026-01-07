/* CONTACT FORM VALIDATION */
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    document.querySelectorAll(".error").forEach(err => err.textContent = "");

    if (name.value.trim() === "") {
        name.nextElementSibling.textContent = "Name is required";
        valid = false;
    }

    if (email.value.trim() === "") {
        email.nextElementSibling.textContent = "Email is required";
        valid = false;
    } else if (!email.value.includes("@")) {
        email.nextElementSibling.textContent = "Email must contain @";
        valid = false;
    }

    if (message.value.trim() === "") {
        message.nextElementSibling.textContent = "Message is required";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
        this.reset();
    }
});

/* TO-DO LIST */
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = text;

    const del = document.createElement("span");
    del.textContent = "❌";
    del.className = "delete";
    del.onclick = () => li.remove();

    li.appendChild(del);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
