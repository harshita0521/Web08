
// AI PLAYGROUND

let promptInput = document.getElementById("ai-prompt");
let outputType = document.getElementById("output-type");

let generateBtn = document.getElementById("generate-btn");
let copyBtn = document.getElementById("copy-btn");
let regenerateBtn = document.getElementById("regenerate-btn");

let resultContent = document.getElementById("result-content");
let resultStatus = document.getElementById("result-status");

let generatedResult = "";



let aiResponses = {

    text: [
        "In a world beyond the stars, imagination has no limits. Every new idea opens a door to another possibility. The universe is full of stories waiting to be discovered.",

        "Creativity begins with a single thought. With curiosity and imagination, even the smallest idea can become something extraordinary.",

        "Far beyond the ordinary world lies a place where dreams take shape, colours come alive and every possibility becomes a new adventure."
    ],

    image: [
        "Image Concept: A magical landscape with floating islands, glowing waterfalls and a beautiful purple sky filled with stars.",

        "Image Concept: A futuristic city surrounded by nature, with transparent buildings, flying vehicles and soft lavender lighting.",

        "Image Concept: A peaceful fantasy garden with oversized flowers, glowing butterflies and a dreamy pastel colour palette."
    ],

    music: [
        "Music Idea: A calm ambient composition with soft piano, gentle electronic sounds and relaxing atmospheric effects.",

        "Music Idea: An energetic electronic track with rhythmic beats, futuristic synth sounds and a powerful cinematic feeling.",

        "Music Idea: A peaceful instrumental melody with acoustic guitar, soft strings and a warm emotional atmosphere."
    ],

    video: [
        "Video Storyboard:\nScene 1: A wide view of a beautiful star-filled sky.\nScene 2: A magical world slowly appears.\nScene 3: The camera moves towards a glowing floating island.",

        "Video Storyboard:\nScene 1: A futuristic city at sunrise.\nScene 2: Flying vehicles move between buildings.\nScene 3: The camera reveals a beautiful green city.",

        "Video Storyboard:\nScene 1: A quiet forest filled with morning mist.\nScene 2: Sunlight enters through the trees.\nScene 3: A magical butterfly flies across the screen."
    ],

    code: [
        "Code Concept:\nCreate a responsive webpage with a clean navigation bar, a creative hero section and interactive buttons using HTML, CSS and JavaScript.",

        "Code Concept:\nBuild a simple digital portfolio with project cards, a contact section and a mobile-friendly layout.",

        "Code Concept:\nCreate a colourful landing page with a heading, description, image area and a button that responds to user clicks."
    ]

};


// Generate Result Function

function generateResult() {

    let userPrompt = promptInput.value.trim();

    if (userPrompt === "") {
        alert("Please enter a prompt first.");
        return;
    }

    let selectedType = outputType.value;

    let responses = aiResponses[selectedType];

    let randomNumber = Math.floor(Math.random() * responses.length);

    generatedResult = responses[randomNumber];

    resultContent.innerHTML =
        '<p class="generated-heading">YOUR ' + selectedType.toUpperCase() + ' RESULT</p>' +
        '<p class="generated-text">' + generatedResult + '</p>';

    resultStatus.textContent = "Result generated";

    copyBtn.disabled = false;
    regenerateBtn.disabled = false;

}


// Generate Button Click

generateBtn.addEventListener("click", generateResult);


// Copy Result

copyBtn.addEventListener("click", function() {

    navigator.clipboard.writeText(generatedResult);

    copyBtn.textContent = "Copied!";

});


// Regenerate Result

regenerateBtn.addEventListener("click", generateResult);


// CONTACT FORM

let contactForm = document.getElementById("contact-form");

let formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("contact-name").value.trim();

    let email = document.getElementById("contact-email").value.trim();

    let subject = document.getElementById("contact-subject").value.trim();

    let message = document.getElementById("contact-message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {

        formMessage.textContent = "Please fill in all the fields.";

        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Thank you, " + name + "! Your message has been received.";

        formMessage.style.color = "green";

        contactForm.reset();

    }

});

