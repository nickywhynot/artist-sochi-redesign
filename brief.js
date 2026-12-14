'use strict';
const form = document.getElementById('brief-form');
const age = document.getElementById('age');
const format = document.getElementById('format');
const date = document.getElementById('date');
const budget = document.getElementById('budget');
const output = document.getElementById('message');
const title = document.getElementById('preview-title');
const copy = document.getElementById('copy');
const copyLabel = document.getElementById('copy-label');
const status = document.getElementById('copy-info');
const note = 'Ничего не отправляется. Текст можно вставить в переписку.';

const ages = {
  '3-5': 'Детям от 3 до 5 лет.',
  '6-8': 'Детям от 6 до 8 лет.',
  '9-12': 'Детям от 9 до 12 лет.',
  '13-16': 'Ребятам от 13 до 16 лет.',
  mixed: 'Гости будут разного возраста.'
};
const formats = {
  theatre: 'Ищем спектакль.',
  magic: 'Ищем шоу фокусов.',
  either: 'Рассматриваем спектакль или фокусы.',
  animator: 'Нужны аниматоры и игры.',
  workshop: 'Ищем мастер-класс.'
};

const dateStyle = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const shortDateStyle = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', timeZone:'UTC'});
const amountStyle = new Intl.NumberFormat('ru-RU');

function fitPreview() {
  output.style.height = '0px';
  const border = output.offsetHeight - output.clientHeight;
  output.style.height = Math.max(108, output.scrollHeight + border + 1) + 'px';
}

function render() {
  const validDate = date.validity.valid && Number.isFinite(date.valueAsNumber);
  const eventDate = validDate ? dateStyle.format(date.valueAsDate) : '';
  const datePunctuation = eventDate.endsWith('.') ? '' : '.';
  const budgetOk = budget.validity.valid && Number.isFinite(budget.valueAsNumber);
  const first = [
    eventDate ? 'Здравствуйте! Планируем детский день рождения в Сочи. Дата: ' + eventDate + datePunctuation :
      'Здравствуйте! Планируем детский день рождения в Сочи.',
    ages[age.value]
  ].filter(Boolean).join(' ');
  const second = [
    formats[format.value],
    'Сможете провести праздник в Сочи? Подскажите, что входит в программу и сколько она длится.',
    budgetOk ? 'Уложимся ли в ' + amountStyle.format(budget.valueAsNumber) + ' ₽ с учётом выезда?' :
      'Сколько это будет стоить с учётом выезда?'
  ].filter(Boolean).join(' ');
  output.value = first + '\n\n' + second;
  const previewHeading = 'Запрос на ' + (validDate ? shortDateStyle.format(date.valueAsDate) : 'праздник');
  title.textContent = previewHeading;
  copyLabel.textContent = 'Скопировать запрос';
  status.textContent = note;
  requestAnimationFrame(fitPreview);
}

form.addEventListener('input', render);
form.addEventListener('change', render);
form.addEventListener('reset', () => requestAnimationFrame(render));
form.addEventListener('submit', event => event.preventDefault());

document.getElementById('example').addEventListener('click', () => {
  const upcoming = new Date();
  upcoming.setDate(upcoming.getDate() + 30);
  const y = upcoming.getFullYear();
  const m = String(upcoming.getMonth() + 1).padStart(2, '0');
  const d = String(upcoming.getDate()).padStart(2, '0');
  age.value = '6-8';
  format.value = 'either';
  date.value = y + '-' + m + '-' + d;
  budget.value = '20000';
  render();
});

copy.addEventListener('click', async () => {
  if (!form.reportValidity()) return;
  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(output.value);
      copied = true;
    }
  } catch {
    // When clipboard permission is unavailable, leave the user's text intact.
  }
  if (copied) {
    status.textContent = 'Запрос скопирован. Его можно вставить в переписку.';
    copyLabel.textContent = 'Скопировано';
  } else {
    output.focus({preventScroll:true});
    output.select();
    output.setSelectionRange(0, output.value.length);
    status.textContent = 'Текст выделен. Нажмите Ctrl+C (на Mac ⌘C) или выберите «Копировать».';
  }
});

window.addEventListener('resize', fitPreview);
document.fonts.ready.then(fitPreview);
const requestedFormats = new Map([['theater','theatre'], ['animation','animator'], ['magic','magic']]);
// In a file or embedded preview the query is normally empty, and defaulting is safe.
const requested = new URLSearchParams(location.search).get('format');
if (requestedFormats.has(requested)) format.value = requestedFormats.get(requested);
render();
