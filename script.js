// Button and poem element
const button = document.getElementById('showPoemBtn');
const poem = document.getElementById('poem');

// Show poem when button is clicked
button.addEventListener('click', () => {
  poem.classList.remove('hidden'); // Show poem
  button.style.display = 'none';   // Hide button after click
});
