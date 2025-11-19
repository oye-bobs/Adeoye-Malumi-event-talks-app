
document.addEventListener('DOMContentLoaded', () => {
  const eventTitleElement = document.getElementById('event-title');
  const scheduleContainer = document.getElementById('schedule-container');
  const searchBar = document.getElementById('search-bar');

  let talks = [];

  fetch('data.json')
    .then(response => response.json())
    .then(data => {
      eventTitleElement.textContent = data.eventTitle;
      talks = data.talks;
      renderSchedule(talks);
    });

  searchBar.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredTalks = talks.filter(talk => {
      return talk.category.some(category => category.toLowerCase().includes(searchTerm));
    });
    renderSchedule(filteredTalks);
  });

  function renderSchedule(talksToRender) {
    scheduleContainer.innerHTML = '';
    let currentTime = new Date('2025-01-01T10:00:00');

    talksToRender.forEach((talk, index) => {
      const startTime = new Date(currentTime);
      const endTime = new Date(startTime.getTime() + talk.duration * 60000);

      const scheduleSlot = document.createElement('div');
      scheduleSlot.classList.add('schedule-slot');

      const timeString = `${formatTime(startTime)} - ${formatTime(endTime)}`;
      scheduleSlot.innerHTML = `
        <div class="schedule-time">${timeString}</div>
        <h2 class="talk-title">${talk.title}</h2>
        <div class="talk-speakers">${talk.speakers.join(', ')}</div>
        <div class="talk-categories">
          ${talk.category.map(cat => `<span class="talk-category">${cat}</span>`).join('')}
        </div>
        <p class="talk-description">${talk.description}</p>
      `;
      scheduleContainer.appendChild(scheduleSlot);

      currentTime = new Date(endTime.getTime() + 10 * 60000); // 10 minute break

      if (index === 2) { // Add lunch break after the 3rd talk
        const lunchStartTime = new Date(currentTime);
        const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60000);
        const lunchSlot = document.createElement('div');
        lunchSlot.classList.add('schedule-slot', 'break');
        const lunchTimeString = `${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}`;
        lunchSlot.innerHTML = `
          <div class="schedule-time">${lunchTimeString}</div>
          <h2 class="talk-title">Lunch Break</h2>
        `;
        scheduleContainer.appendChild(lunchSlot);
        currentTime = new Date(lunchEndTime.getTime() + 10 * 60000); // 10 minute break
      }
    });
  }

  function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
});
