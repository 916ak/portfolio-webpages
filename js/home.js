(function () {
  const expertiseCells = document.querySelectorAll('[data-expertise-square]');
  const expertiseReadout = document.getElementById('expertise-readout');
  expertiseCells.forEach(function (cell) {
    cell.addEventListener('click', function () {
      expertiseCells.forEach(function (item) {
        item.classList.remove('bg-blue-bonnet', 'text-on-blue-bonnet');
      });
      cell.classList.add('bg-blue-bonnet', 'text-on-blue-bonnet');
      if (expertiseReadout) {
        expertiseReadout.textContent = cell.getAttribute('data-coord') + ': ' + cell.getAttribute('data-note');
      }
    });
  });

  const moveSquares = document.querySelectorAll('.your-move-sq');
  const moveStatus = document.getElementById('move-status');
  const moveTopic = document.getElementById('move-topic');
  const moveCaption = document.getElementById('move-caption');

  moveSquares.forEach(function (square) {
    square.dataset.originalHtml = square.innerHTML;
    square.addEventListener('click', function () {
      const coord = square.getAttribute('data-move-square');
      const topic = square.getAttribute('data-move-topic') || 'Your Move';
      const prompt = square.getAttribute('data-move-prompt') || '';

      moveSquares.forEach(function (item) {
        item.classList.remove('bg-blaze-orange', 'text-on-blaze-orange');
        item.setAttribute('aria-pressed', 'false');
        if (item.dataset.originalHtml) {
          item.innerHTML = item.dataset.originalHtml;
        }
      });

      square.classList.add('bg-blaze-orange', 'text-on-blaze-orange');
      square.setAttribute('aria-pressed', 'true');
      square.innerHTML = '<span class="font-headline text-title-lg leading-none">♞</span>';
      if (moveStatus) moveStatus.textContent = '♞ ' + coord + ' · ' + topic.split(' ')[0].toUpperCase();
      if (moveTopic) moveTopic.textContent = topic;
      if (moveCaption) moveCaption.textContent = prompt;
    });
  });
})();
