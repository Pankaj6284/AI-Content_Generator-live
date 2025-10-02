// script.js (Yeh file button click ko handle karti hai aur server se baat karti hai)

// Server ka URL jahaan se AI response aayega.
const API_URL = 'http://localhost:3000/generate-caption'; 

// Elements ko ID se select karna
const form = document.getElementById('caption-form');
const topicInput = document.getElementById('topic-input');
const toneSelect = document.getElementById('tone-select');
const platformSelect = document.getElementById('platform-select');
const resultText = document.getElementById('result-text');
const generateButton = document.getElementById('generate-btn');

// Form submit hone par kya karna hai:
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Default form submission ko rokna
    
    // User input data collect karna
    const topic = topicInput.value;
    const tone = toneSelect.value;
    const platform = platformSelect.value;
    
    // Validation
    if (!topic) {
        resultText.textContent = "Please enter a topic to generate content.";
        return;
    }

    // UI Feedback: Button ko disable karo aur loading message dikhao
    generateButton.disabled = true;
    generateButton.textContent = 'Generating... Please wait.';
    resultText.textContent = 'Generating AI content...';
    
    // Data jo server ko bhejna hai
    const requestData = {
        topic: topic,
        tone: tone,
        platform: platform
    };

    try {
        // Server ko request bhejna
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
        });

        const data = await response.json();

        // Response check karna
        if (response.ok) {
            // AI ka result dikhana
            resultText.textContent = data.caption || 'No caption generated.';
        } else {
            // Server error dikhana
            resultText.textContent = data.error || 'Error connecting to the AI server.';
        }

    } catch (error) {
        console.error('Fetch error:', error);
        resultText.textContent = 'An error occurred. Check if the Node.js server is running.';
    } finally {
        // Button ko wapas enable karna
        generateButton.disabled = false;
        generateButton.textContent = 'Generate Content';
    }
});