const searchBtn = document.getElementById('searchBtn');
const wordInput = document.getElementById('wordInput');
const resultArea = document.getElementById('resultArea');
const errorMsg = document.getElementById('errorMessage');

let currentAudio = null;

const getDefinition = async () => {
    const word = wordInput.value.trim();
    
    // Feature 5: Empty input handling
    if (!word) {
        alert("Enter a word to search!");
        return;
    }

    // Resetting View
    errorMsg.classList.add('hidden');
    resultArea.classList.add('hidden');

    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        
        // Feature 5: Word not found handling
        if (!response.ok) {
            throw new Error("Word not found. Please try another word.");
        }

        const data = await response.json();
        renderWord(data[0]);

    } catch (err) {
        errorMsg.innerText = err.message;
        errorMsg.classList.remove('hidden');
    }
};

function renderWord(data) {
    // Feature 1 & 2: Display word and meaning
    document.getElementById('displayWord').innerText = data.word;
    
    // Feature 4: Phonetic
    document.getElementById('phoneticText').innerText = data.phonetic || "";

    const meaningData = data.meanings[0];
    document.getElementById('pos').innerText = meaningData.partOfSpeech;
    document.getElementById('definition').innerText = meaningData.definitions[0].definition;

    // Feature 3: Example Sentence
    const example = meaningData.definitions[0].example;
    document.getElementById('exampleSentence').innerText = example ? `"${example}"` : "Example not available";

    // Feature 4: Audio Pronunciation
    const audioObj = data.phonetics.find(p => p.audio !== "");
    const audioBtn = document.getElementById('playAudio');
    
    if (audioObj) {
        currentAudio = new Audio(audioObj.audio);
        audioBtn.style.display = "block";
    } else {
        audioBtn.style.display = "none";
    }

    resultArea.classList.remove('hidden');
}

// Feature 1: Event Listeners (Button and Enter Key)
searchBtn.addEventListener('click', getDefinition);

wordInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        getDefinition();
    }
});

document.getElementById('playAudio').addEventListener('click', () => {
    if (currentAudio) currentAudio.play();
});