// COUNTDOWN
const eventDate = new Date("2025-04-19T09:00:00");

setInterval(() => {
    const now = new Date();
    const diff = eventDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("timer").innerText = days + " days left";
}, 1000);


// FORM VALIDATION
document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name.length < 3) {
        alert("Name too short");
        return;
    }

    document.getElementById("msg").innerText = "Registered Successfully!";
    this.reset();
});


// IMAGE UPLOAD (GALLERY)
document.getElementById("upload").addEventListener("change", function(e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = function() {
        const img = document.createElement("img");
        img.src = reader.result;
        document.getElementById("gallery-container").appendChild(img);
    };

    if (file) reader.readAsDataURL(file);
});