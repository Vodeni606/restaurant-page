export function loadHome() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const div = document.createElement('div');
  div.classList.add('home-page');

  const h1 = document.createElement('h1');
  h1.textContent = 'Welcome to My Restaurant';

  const p = document.createElement('p');
  p.textContent = 'Best food in town!';

  const hours = document.createElement('p');
  hours.textContent = 'Open from these hours:';

  const hoursList = document.createElement('ul');
  const days = ['Mon-Fri: 9am - 10pm', 'Saturday: 10am - 11pm', 'Sunday: 11am - 9pm'];
  days.forEach(day => {
    const li = document.createElement('li');
    li.textContent = day;
    hoursList.appendChild(li);
  });

  div.appendChild(h1);
  div.appendChild(p);
  div.appendChild(hours);
  div.appendChild(hoursList);
  content.appendChild(div);
}