
const startVoiceInput = (setInput) => {
    if (!("webkitSpeechRecognition" in window)) {
        alert("Voice input not supported in this browser");
        return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN"; // change if needed
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
        const speechText = event.results[0][0].transcript;
        setInput(speechText); // 👈 fill input box
    };

    recognition.onerror = (err) => {
        console.error("Voice input error:", err);
    };
};

export default startVoiceInput;
