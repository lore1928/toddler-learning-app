// Global variables
let currentScreen = 'main-menu';
let speechEnabled = false;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Check if speech synthesis is available
    if ('speechSynthesis' in window) {
        speechEnabled = true;
        console.log('Speech synthesis available');
    }
    
    // Add click listeners to all interactive elements
    addEventListeners();
    
    // Show welcome message
    setTimeout(() => {
        speak('Welcome to Learning Fun! Choose shapes, colors, or animals to learn!');
    }, 1000);
});

// Function to show different screens
function showScreen(screenId) {
    // Hide current screen
    const currentScreenElement = document.querySelector('.screen.active');
    if (currentScreenElement) {
        currentScreenElement.classList.remove('active');
    }
    
    // Show new screen
    let targetScreen;
    if (screenId === 'shapes') {
        targetScreen = document.getElementById('shapes-screen');
        speak('Let\'s learn shapes!');
    } else if (screenId === 'colors') {
        targetScreen = document.getElementById('colors-screen');
        speak('Let\'s learn colors!');
    } else if (screenId === 'animals') {
        targetScreen = document.getElementById('animals-screen');
        speak('Let\'s learn about animals!');
    } else {
        targetScreen = document.getElementById('main-menu');
        speak('Choose shapes, colors, or animals to learn!');
    }
    
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
        
        // Add entrance animation
        targetScreen.style.opacity = '0';
        targetScreen.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            targetScreen.style.transition = 'all 0.5s ease';
            targetScreen.style.opacity = '1';
            targetScreen.style.transform = 'translateY(0)';
        }, 100);
    }
}

// Function to speak text using Web Speech API
function speak(text, rate = 0.8) {
    if (!speechEnabled) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = 1.2;
    utterance.volume = 1;
    
    // Try to use a child-friendly voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
        voice.name.includes('Female') || 
        voice.name.includes('Karen') ||
        voice.name.includes('Samantha') ||
        voice.lang.includes('en')
    );
    
    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }
    
    window.speechSynthesis.speak(utterance);
}

// Function to show celebration animation
function showCelebration() {
    const celebration = document.getElementById('celebration');
    const celebrationEmoji = document.querySelector('.celebration-emoji');
    const celebrationText = document.querySelector('.celebration-text');
    
    // Random celebration messages and emojis
    const messages = [
        'Great job!', 'Awesome!', 'Well done!', 'Amazing!', 
        'Fantastic!', 'You did it!', 'Super!', 'Wonderful!'
    ];
    const emojis = ['🎉', '🌟', '👏', '🎊', '✨', '🥳', '🎈', '🏆'];
    
    celebrationText.textContent = messages[Math.floor(Math.random() * messages.length)];
    celebrationEmoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    celebration.classList.add('show');
    
    // Play celebration sound
    playSound('celebration');
    
    // Hide after animation
    setTimeout(() => {
        celebration.classList.remove('show');
    }, 2000);
}

// Function to create simple sound effects
function playSound(type) {
    // Create audio context for sound effects
    if (typeof window.AudioContext !== 'undefined' || typeof window.webkitAudioContext !== 'undefined') {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioContext = new AudioContext();
        
        let frequency, duration;
        
        switch(type) {
            case 'click':
                frequency = 800;
                duration = 0.1;
                break;
            case 'celebration':
                // Play a happy tune
                playHappyTune(audioContext);
                return;
            case 'success':
                frequency = 1000;
                duration = 0.2;
                break;
            default:
                frequency = 600;
                duration = 0.1;
        }
        
        // Create oscillator for simple beep
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }
}

// Function to play a happy celebration tune
function playHappyTune(audioContext) {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C
    const noteDuration = 0.2;
    
    notes.forEach((frequency, index) => {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'square';
            
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + noteDuration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + noteDuration);
        }, index * noteDuration * 1000);
    });
}

// Function to add event listeners to interactive elements
function addEventListeners() {
    // Add listeners to shape items
    const shapeItems = document.querySelectorAll('.shape-item');
    shapeItems.forEach(item => {
        item.addEventListener('click', handleShapeClick);
        item.addEventListener('touchstart', handleShapeClick);
    });
    
    // Add listeners to color items
    const colorItems = document.querySelectorAll('.color-item');
    colorItems.forEach(item => {
        item.addEventListener('click', handleColorClick);
        item.addEventListener('touchstart', handleColorClick);
    });
    
    // Add listeners to animal items
    const animalItems = document.querySelectorAll('.animal-item');
    animalItems.forEach(item => {
        item.addEventListener('click', handleAnimalClick);
        item.addEventListener('touchstart', handleAnimalClick);
    });
    
    // Add listeners to menu buttons
    const menuButtons = document.querySelectorAll('.menu-btn');
    menuButtons.forEach(button => {
        button.addEventListener('click', () => playSound('click'));
        button.addEventListener('touchstart', () => playSound('click'));
    });
    
    // Add listeners to back buttons
    const backButtons = document.querySelectorAll('.back-btn');
    backButtons.forEach(button => {
        button.addEventListener('click', () => playSound('click'));
        button.addEventListener('touchstart', () => playSound('click'));
    });
}

// Handle shape clicks
function handleShapeClick(event) {
    event.preventDefault();
    const shapeItem = event.currentTarget;
    const shapeName = shapeItem.dataset.shape;
    
    // Add click animation
    shapeItem.style.transform = 'scale(0.95)';
    setTimeout(() => {
        shapeItem.style.transform = '';
    }, 150);
    
    // Play sound and speak
    playSound('success');
    speak(`This is a ${shapeName}!`);
    
    // Show celebration
    setTimeout(() => {
        showCelebration();
    }, 500);
    
    // Add sparkle effect
    addSparkleEffect(shapeItem);
}

// Handle color clicks
function handleColorClick(event) {
    event.preventDefault();
    const colorItem = event.currentTarget;
    const colorName = colorItem.dataset.color;
    
    // Add click animation
    colorItem.style.transform = 'scale(0.95)';
    setTimeout(() => {
        colorItem.style.transform = '';
    }, 150);
    
    // Play sound and speak
    playSound('success');
    speak(`This is ${colorName}!`);
    
    // Show celebration
    setTimeout(() => {
        showCelebration();
    }, 500);
    
    // Add sparkle effect
    addSparkleEffect(colorItem);
}

// Handle animal clicks
function handleAnimalClick(event) {
    event.preventDefault();
    const animalItem = event.currentTarget;
    const animalName = animalItem.dataset.animal;
    const animalSound = animalItem.dataset.sound;
    
    // Add click animation with extra bounce for animals
    animalItem.style.transform = 'scale(0.9)';
    setTimeout(() => {
        animalItem.style.transform = '';
    }, 200);
    
    // Play sound and speak both name and sound
    playSound('success');
    
    // First announce the animal name, then make the sound
    speak(`This is a ${animalName}!`);
    
    setTimeout(() => {
        speak(animalSound, 0.9); // Slightly faster for animal sounds
    }, 1500);
    
    // Show celebration with longer delay for animal sounds
    setTimeout(() => {
        showCelebration();
    }, 800);
    
    // Add special animal sparkle effect
    addAnimalSparkleEffect(animalItem);
}

// Function to add sparkle effect to clicked items
function addSparkleEffect(element) {
    const sparkles = document.createElement('div');
    sparkles.innerHTML = '✨';
    sparkles.style.position = 'absolute';
    sparkles.style.fontSize = '2rem';
    sparkles.style.pointerEvents = 'none';
    sparkles.style.zIndex = '1000';
    sparkles.style.animation = 'sparkle 1s ease-out forwards';
    
    // Position sparkles randomly around the element
    const rect = element.getBoundingClientRect();
    sparkles.style.left = (rect.left + Math.random() * rect.width) + 'px';
    sparkles.style.top = (rect.top + Math.random() * rect.height) + 'px';
    
    document.body.appendChild(sparkles);
    
    // Remove sparkles after animation
    setTimeout(() => {
        if (sparkles.parentNode) {
            sparkles.parentNode.removeChild(sparkles);
        }
    }, 1000);
}

// Function to add special animal sparkle effect
function addAnimalSparkleEffect(element) {
    const animalEmojis = ['🌟', '✨', '💫', '⭐', '🎉', '🎊'];
    const numberOfSparkles = 3;
    
    for (let i = 0; i < numberOfSparkles; i++) {
        setTimeout(() => {
            const sparkles = document.createElement('div');
            sparkles.innerHTML = animalEmojis[Math.floor(Math.random() * animalEmojis.length)];
            sparkles.style.position = 'absolute';
            sparkles.style.fontSize = '1.5rem';
            sparkles.style.pointerEvents = 'none';
            sparkles.style.zIndex = '1000';
            sparkles.style.animation = 'animalSparkle 1.5s ease-out forwards';
            
            // Position sparkles in a circle around the element
            const rect = element.getBoundingClientRect();
            const angle = (i / numberOfSparkles) * 2 * Math.PI;
            const radius = 50;
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            sparkles.style.left = (centerX + Math.cos(angle) * radius) + 'px';
            sparkles.style.top = (centerY + Math.sin(angle) * radius) + 'px';
            
            document.body.appendChild(sparkles);
            
            // Remove sparkles after animation
            setTimeout(() => {
                if (sparkles.parentNode) {
                    sparkles.parentNode.removeChild(sparkles);
                }
            }, 1500);
        }, i * 200); // Stagger the sparkles
    }
}

// Add sparkle animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes animalSparkle {
        0% {
            transform: scale(0) rotate(0deg) translateY(0);
            opacity: 1;
        }
        25% {
            transform: scale(1.2) rotate(90deg) translateY(-10px);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg) translateY(-20px);
            opacity: 0.9;
        }
        75% {
            transform: scale(1.3) rotate(270deg) translateY(-15px);
            opacity: 0.7;
        }
        100% {
            transform: scale(0) rotate(360deg) translateY(-30px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Make sure voices are loaded for speech synthesis
if ('speechSynthesis' in window) {
    // Sometimes voices aren't loaded immediately
    let voicesLoaded = false;
    
    function loadVoices() {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0 && !voicesLoaded) {
            voicesLoaded = true;
            console.log('Voices loaded:', voices.map(v => v.name));
        }
    }
    
    // Load voices
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    loadVoices(); // Try loading immediately too
}

// Prevent context menu on touch devices for better mobile experience
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// Add touch feedback for better mobile experience
document.addEventListener('touchstart', function() {}, {passive: true});

// Export functions for global access (for onclick handlers in HTML)
window.showScreen = showScreen; 