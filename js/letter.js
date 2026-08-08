// Add this inside letter.js when typewriter finishes writing the text
function onTypewriterComplete() {
  setTimeout(() => {
    const meetBtn = document.getElementById('meet-treasure-btn');
    if (meetBtn) {
      meetBtn.style.display = 'inline-block';
      meetBtn.classList.add('fade-in');
    }
  }, 1000); // Waits 1 second after last character
}

// Event handler for the button click:
document.getElementById('meet-treasure-btn').addEventListener('click', () => {
  window.location.href = "members.html"; // Same folder redirect
});
// Inside js/letter.js

const meetBtn = document.getElementById('meet-treasure-btn');

// Call this function when your typewriter typing animation finishes
function onTypewriterFinish() {
  setTimeout(() => {
    if (meetBtn) {
      meetBtn.classList.add('show'); // Fade in the button
    }
  }, 1000); // 1-second delay
}

// Redirect to members.html on click
if (meetBtn) {
  meetBtn.addEventListener('click', () => {
    window.location.href = "members.html"; // Same 'pages' folder directory
  });
}