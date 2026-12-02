// The trailer stays disconnected from the network until the visitor requests it.
const trailerStart = document.querySelector('.aika-trailer-start');
const aikaTrailer = document.getElementById('aika-trailer');
if (trailerStart && aikaTrailer) {
  trailerStart.addEventListener('click', () => {
    aikaTrailer.src = aikaTrailer.dataset.src;
    aikaTrailer.hidden = false;
    trailerStart.hidden = true;
    aikaTrailer.focus();
    aikaTrailer.play().catch(() => { /* Native controls remain available. */ });
  }, { once: true });
}
