function showGreeting() {
    const name = document.getElementById("name").value;
    const mood = document.getElementById("mood").value;

    const hour = new Date().getHours();
    let timeMessage = "";

    if (hour < 12) {
        timeMessage = "Good Morning";
    } else if (hour < 17) {
        timeMessage = "Good Afternoon";
    } else if (hour < 20) {
        timeMessage = "Good Evening";
    } else {
        timeMessage = "Good Night";
    }

    const fullMessage = `${timeMessage}, ${name}! You seem to be feeling ${mood} today 😊`;

    const msgBox = document.getElementById("message");
    msgBox.textContent = fullMessage;

    msgBox.style.opacity = "1";
}
