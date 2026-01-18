// Function to start camera with loading state
function startCamera(videoElementId) {
    const video = document.getElementById(videoElementId);
    const container = document.querySelector('.camera-container');
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    container.appendChild(spinner); // Show loading spinner

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(function(stream) {
                video.srcObject = stream;
                video.play();
                container.removeChild(spinner); // Hide spinner
                // Tooltip: Add a small help text
                const tooltip = document.createElement('p');
                tooltip.textContent = 'Perform gestures in front of the camera.';
                tooltip.style.fontSize = '14px';
                tooltip.style.color = '#666';
                container.appendChild(tooltip);
            })
            .catch(function(err) {
                container.removeChild(spinner);
                console.error("Error accessing camera: ", err);
                alert("Camera access denied. Please allow permissions and try again. Error: " + err.message);
            });
    } else {
        container.removeChild(spinner);
        alert("Camera not supported in this browser. Please use Chrome or Firefox.");
    }
}

// Gesture meanings mapping (expand for real AI)
const gestureMeanings = {
    "Food": "I am hungry",
    "Hello": "Greetings",
    "Water": "I'm thirsty",
    "Work": "Let's start working",
    "Good Morning": "Morning Greeting",
    // Add more as needed
};

// Stub for AI recognition (replace with real model, e.g., TensorFlow.js)
function recognizeGesture(videoElement) {
    // Placeholder: Simulate recognition based on random or model output
    // In real implementation: Process video frame and return gesture
    const gestures = Object.keys(gestureMeanings);
    return gestures[Math.floor(Math.random() * gestures.length)]; // Random for demo
}

// Enhanced gesture processing with loading
function processGestureToText() {
    const output = document.getElementById('text-output');
    const button = event.target;
    button.disabled = true;
    button.textContent = 'Processing...';
    output.innerHTML = '<div class="spinner"></div>'; // Show spinner in output

    // Simulate processing delay (replace with real model call)
    setTimeout(() => {
        const recognizedGesture = recognizeGesture(document.getElementById('camera'));
        const meaning = gestureMeanings[recognizedGesture] || "Unknown gesture";
        const formattedOutput = `${recognizedGesture} (${meaning})`;
        output.textContent = formattedOutput;
        speakText(meaning); // Speak the meaning
        button.disabled = false;
        button.textContent = 'Process Gesture';

        // Add Retry button for real-time feedback
        const retryButton = document.createElement('button');
        retryButton.textContent = 'Retry';
        retryButton.className = 'btn btn-secondary mt-2';
        retryButton.onclick = processGestureToText;
        output.appendChild(retryButton);

        // Feedback counter logic
        let interactionCount = parseInt(localStorage.getItem('interactionCount') || 0);
        interactionCount++;
        localStorage.setItem('interactionCount', interactionCount);
        if (interactionCount >= 3) { // Show after 3 interactions
            const modal = new bootstrap.Modal(document.getElementById('feedbackModal'));
            modal.show();
            localStorage.setItem('interactionCount', 0); // Reset
        }
    }, 2000); // 2-second delay for demo
}

// Updated feedback submission (non-blocking)
function submitFeedback() {
    const feedback = document.getElementById('feedback-text').value;
    const existingFeedback = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    existingFeedback.push({ rating: selectedRating, text: feedback, timestamp: Date.now() });
    localStorage.setItem('feedbacks', JSON.stringify(existingFeedback));
    console.log('Feedback saved:', existingFeedback); // Non-blocking
    bootstrap.Modal.getInstance(document.getElementById('feedbackModal')).hide();
}