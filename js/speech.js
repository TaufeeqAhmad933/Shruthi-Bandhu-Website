let audioEnabled = localStorage.getItem('audioEnabled') === 'true' || true;  // Default to true, persist across sessions

function toggleAudio() {
    audioEnabled = !audioEnabled;
    localStorage.setItem('audioEnabled', audioEnabled);  // Save to localStorage
    const button = document.getElementById('audio-toggle');
    button.textContent = audioEnabled ? 'Disable Audio' : 'Enable Audio';
}

function speakText(text) {
    if (audioEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = currentLang === 'hi' ? 'hi-IN' : 'en-US';  // Set language for speech
        window.speechSynthesis.speak(utterance);
    } else if (!audioEnabled) {
        console.log('Audio disabled: Text not spoken.');
    } else {
        alert("Text-to-speech not supported.");
    }
}