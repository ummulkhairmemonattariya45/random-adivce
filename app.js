const adviceEl = document.getElementById('advice');
const btn = document.getElementById('generateBtn');
const card = document.querySelector('.card');

function getAdvice() {
  fetch('https://api.adviceslip.com/advice')
    .then(res => res.json())
    .then(data => {
      // Update advice text
      adviceEl.textContent = data.slip.advice;

      // Trigger fade-in animation again
      card.style.opacity = 0;
      void card.offsetWidth;  // Trigger reflow to restart animation
      card.style.animation = 'fadeIn 0.6s forwards';
    })
    .catch(() => {
      adviceEl.textContent = "Oops! Couldn't get advice. Try again.";
    });
}

btn.addEventListener('click', getAdvice);

// Load one advice on page load
getAdvice();
