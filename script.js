const toggle = document.getElementById('toggle');
const body = document.body;
const letter = document.getElementById('letter');

toggle.addEventListener('change', () => {
    
  body.classList.toggle('light');

  letter.classList.toggle('show');
});
