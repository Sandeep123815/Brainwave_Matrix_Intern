function formatDate(dateStr) {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  return new Date(dateStr).toLocaleDateString(undefined, options);
}

function loadCards() {
  const cardsContainer = document.getElementById('cards');
  cardsContainer.innerHTML = '';

  const allKeys = Object.keys(localStorage);
  const dateKeys = allKeys.filter((key) => /^\d{4}-\d{2}-\d{2}$/.test(key));
  dateKeys.sort();

  if (dateKeys.length === 0) {
    cardsContainer.innerHTML = '<p>No saved days yet.</p>';
    return;
  }

  dateKeys.forEach((date) => {
    const card = document.createElement('div');
    card.className = 'card';

    const dateTitle = document.createElement('div');
    dateTitle.className = 'card-date';
    dateTitle.textContent = formatDate(date);

    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'card-buttons';

    const viewBtn = document.createElement('button');
    viewBtn.textContent = 'View';
    viewBtn.className = 'view-btn';
    viewBtn.onclick = () => {
      window.location.href = `day.html?date=${date}`;
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = () => {
      localStorage.removeItem(date);
      showToast(`Tasks for ${formatDate(date)} deleted.`, 'success');
      loadCards();
    };

    buttonGroup.appendChild(viewBtn);
    buttonGroup.appendChild(deleteBtn);
    card.appendChild(dateTitle);
    card.appendChild(buttonGroup);
    cardsContainer.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadCards();

  const goToDateBtn = document.getElementById('go-to-date');
  goToDateBtn.addEventListener('click', () => {
    const selectedDate = document.getElementById('date').value;
    if (selectedDate) {
      window.location.href = `day.html?date=${selectedDate}`;
    } else {
      showToast('Please select a date.', 'error');
    }
  });
});

function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
