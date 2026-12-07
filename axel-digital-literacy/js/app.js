const LECTURES = [
  { id: 1, title: "Техника безопасности", desc: "Требования гигиены при работе с ПК и цифровым окружением, принципы фон Неймана, Гарвардская архитектура, память и шины." },
  { id: 2, title: "Программное обеспечение", desc: "Виды ПО, операционные системы, файловые системы и утилиты." },
  { id: 3, title: "Законодательство о ПО", desc: "Лицензирование, проприетарное и свободное ПО, ответственность." },
  { id: 4, title: "Принципы построения и аппаратные компоненты компьютерных сетей", desc: "Сетевые протоколы, стек TCP/IP, DNS и сервисы Интернета." },
  { id: 5, title: "Виды деятельности сети Интернет", desc: "Сервисы Интернета, геоинформационные системы, сервисы реального времени, интернет-торговля." }
];

// Безопасно достает имя из ФИО
function getFirstName(fullName) {
  if (!fullName) return '';
  const parts = fullName.trim().split(/\s+/);
  return parts.length >= 2 ? parts[1] : parts[0];
}

window.addEventListener('DOMContentLoaded', () => {
  const name = localStorage.getItem('studentName');
  if (name) {
    document.getElementById('welcomeScreen').classList.add('d-none');
    document.getElementById('mainScreen').classList.remove('d-none');

    // Подставляем данные в шапку и приветствие
    const firstName = getFirstName(name);
    document.getElementById('navUserName').textContent = name;
    document.getElementById('navGroup').textContent = localStorage.getItem('studentGroup') || '—';
    document.getElementById('welcomeName').textContent = firstName;

    setRandomAvatar();

    renderLectures();
    updateProgress();
  }
});

function showRegistration() {
  document.getElementById('welcomeScreen').classList.add('d-none');
  document.getElementById('registrationScreen').classList.remove('d-none');
}

document.getElementById('regForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  const group = document.getElementById('group').value.trim();

  localStorage.setItem('studentName', name);
  localStorage.setItem('studentGroup', group);

  document.getElementById('registrationScreen').classList.add('d-none');
  document.getElementById('mainScreen').classList.remove('d-none');

  const firstName = getFirstName(name);
  document.getElementById('navUserName').textContent = name;
  document.getElementById('navGroup').textContent = group;
  document.getElementById('welcomeName').textContent = firstName;

  renderLectures();
  updateProgress();
});

function renderLectures() {
  const grid = document.getElementById('lecturesGrid');
  grid.innerHTML = '';

  LECTURES.forEach(lec => {
    const passed = localStorage.getItem(`lecture_${lec.id}_passed`) === 'true';

    const card = document.createElement('div');
    card.className = `lecture-card ${passed ? 'completed' : ''}`;

    // ИЗМЕНЕНИЕ ЗДЕСЬ: ссылка ведет на lecture1.html, lecture2.html и т.д.
    card.innerHTML = `
      <div class="badge-status ${passed ? 'success' : ''}">
        ${passed ? 'Пройдено' : 'Не начат'}
      </div>
      <div class="lecture-number">${lec.id}</div>
      <h5>${lec.title}</h5>
      <p>${lec.desc}</p>
      <a href="lecture${lec.id}.html" class="btn btn-start w-100 text-center text-decoration-none mt-3">
        ${passed ? 'Повторить' : 'Начать'}
      </a>
    `;
    grid.appendChild(card);
  });
}

function updateProgress() {
  const passedCount = LECTURES.filter(l =>
    localStorage.getItem(`lecture_${l.id}_passed`) === 'true'
  ).length;

  const total = LECTURES.length;
  const percent = Math.round((passedCount / total) * 100);

  // Обновляем полосу и текст
  document.getElementById('progressBar').style.width = percent + '%';
  document.getElementById('progressText').textContent = percent + '%';

  // Обновляем статистику в темном блоке
  document.getElementById('statProgress').textContent = percent + '%';
  document.getElementById('statPassed').textContent = passedCount;
  document.getElementById('remainingLectures').textContent = total - passedCount;

  // Обновляем квадратики с цифрами 1-5
  LECTURES.forEach((l, index) => {
    const stepEl = document.getElementById(`step-${l.id}`);
    const isPassed = localStorage.getItem(`lecture_${l.id}_passed`) === 'true';

    if (isPassed) {
      stepEl.classList.add('completed');
      stepEl.classList.remove('active');
    } else if (l.id === passedCount + 1) {
      stepEl.classList.add('active'); // Подсвечиваем текущую лекцию
      stepEl.classList.remove('completed');
    } else {
      stepEl.classList.remove('active', 'completed');
    }
  });

  // Показываем кнопку сертификата, если всё пройдено
  if (percent === 100) {
    document.getElementById('certBtn').classList.remove('d-none');
  } else {
    document.getElementById('certBtn').classList.add('d-none');
  }
}

function resetProgress() {
  if (!confirm('Точно сбросить весь прогресс? Это действие необратимо.')) return;
  localStorage.clear();
  location.reload();
}

// Возврат на экран приветствия
function goBackToWelcome() {
  // Скрываем экран регистрации
  document.getElementById('registrationScreen').classList.add('d-none');
  // Показываем экран приветствия
  document.getElementById('welcomeScreen').classList.remove('d-none');
}

// Функция для установки случайной иконки
function setRandomAvatar() {
  // Массив с классами иконок Bootstrap
  const icons = [
    'bi-person',       // Человечек
    'bi-emoji-smile',  // Смайлик
    'bi-robot',        // Робот
    'bi-cpu',          // Процессор
    'bi-controller',   // Геймпад
    'bi-lightbulb',    // Лампочка (идея)
    'bi-bug',          // Жук (баг)
    'bi-floppy',       // Дискета
    'bi-code-slash',   // Код
    'bi-mortarboard',  // Шапочка выпускника
    'bi-pc-display',   // Монитор
    'bi-globe'         // Глобус
  ];

  // Выбираем случайную иконку
  const randomIcon = icons[Math.floor(Math.random() * icons.length)];

  // Находим контейнер и иконку внутри него
  const avatarContainer = document.getElementById('userAvatar');
  if (avatarContainer) {
    const iconElement = avatarContainer.querySelector('i');
    if (iconElement) {
      // Удаляем старый класс person и ставим новый
      iconElement.className = `text-white ${randomIcon}`;
    }
  }
}