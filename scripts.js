function createGreeting() {
    // Declare variables to hold the input value
    let userName = document.getElementById("nameInput").value;
    let magicWord = document.getElementById("magicWordInput").value;

    // Create the magical greeting message
    let greetingMessage = `Hello, ${userName}! May the power of ${magicWord} be with you!`;

    // Display the greeting message on the webpage
    document.getElementById("greetingOutput").innerText = greetingMessage;

    // Display the greeting message in an alert box
    alert(greetingMessage);
}
