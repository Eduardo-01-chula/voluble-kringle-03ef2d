const envelope = document.getElementById('envelope');

envelope.addEventListener('click', () => {
  if (!envelope.classList.contains('open')) {
    envelope.classList.add('open');
    // Espera 400ms y lanza los corazones
    setTimeout(confetti, 400); 
  } else {
    envelope.classList.remove('open');
  }
});



