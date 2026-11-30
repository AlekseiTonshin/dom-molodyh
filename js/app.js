const FORM_URL = 'https://forms.yandex.ru/u/6ad9cb5b95add5d1b4c4c88f';
// ВСТАВЬТЕ ссылку на PDF с пространствами (доступ «по ссылке» должен быть открыт)
const PDF_URL = 'https://ВСТАВЬТЕ-ССЫЛКУ-НА-PDF';

const $ = (sel) => document.querySelector(sel);
const home = $('#screen-home');
const formScreen = $('#screen-form');
const frame = $('#form-frame');

// 1. Сообщаем ВКонтакте, что приложение запустилось (обязательно).
//    Вне ВК (при проверке с компьютера) вызов тихо завершится ошибкой — это нормально.
try {
  vkBridge.send('VKWebAppInit').catch(() => {});
} catch (e) {
  console.warn('VK Bridge недоступен (приложение открыто вне ВКонтакте)');
}

// 2. Открытие внешней ссылки (в ВК — через VK Bridge, вне ВК — обычным способом)
function openExternal(url) {
  try {
    vkBridge.send('VKWebAppOpenLink', { url }).catch(() => window.open(url, '_blank'));
  } catch (err) {
    window.open(url, '_blank');
  }
}

// 3. Переключение экранов
function openForm() {
  if (!frame.src) frame.src = FORM_URL + '?iframe=1'; // форма грузится при первом открытии
  home.hidden = true;
  formScreen.hidden = false;
  window.scrollTo(0, 0);
}

function closeForm() {
  formScreen.hidden = true;
  home.hidden = false;
  window.scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-open-form]')) openForm();
});
$('#back').addEventListener('click', closeForm);
$('#pdf-link').addEventListener('click', () => openExternal(PDF_URL));
$('#form-link').addEventListener('click', (e) => {
  e.preventDefault();
  openExternal(FORM_URL);
});
