// Демо-данные сообщений (можно будет грузить с сервера)
const chatMessages = {
  1: [
    { sender: "Андрей", text: "Привет!" },
    { sender: "Я", text: "Привет, как дела?" }
  ],
  2: [
    { sender: "Марина", text: "Привет, что делаешь?" },
    { sender: "Я", text: "Смотрю фильм" }
  ]
};

let currentChatId = 1;

const chatList = document.getElementById("chatList");
const messagesContainer = document.getElementById("messages");
const chatHeader = document.getElementById("chatHeader");
const messageText = document.getElementById("messageText");
const sendBtn = document.getElementById("sendBtn");

// Функция отображения сообщений
function renderMessages() {
  messagesContainer.innerHTML = "";
  chatMessages[currentChatId].forEach(msg => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.classList.add(msg.sender === "Я" ? "mine" : "theirs");
    div.innerHTML = `<div class="sender">${msg.sender}</div><div>${msg.text}</div>`;
    messagesContainer.appendChild(div);
  });
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Отправка сообщения
function sendMessage() {
  const text = messageText.value.trim();
  if (text === "") return;
  chatMessages[currentChatId].push({ sender: "Я", text });
  messageText.value = "";
  renderMessages();
}

// Выбор чата
chatList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    document.querySelectorAll("#chatList li").forEach(li => li.classList.remove("active"));
    e.target.classList.add("active");

    currentChatId = parseInt(e.target.dataset.chat);
    chatHeader.textContent = e.target.textContent;
    renderMessages();
  }
});

// Кнопка отправки
sendBtn.addEventListener("click", sendMessage);

// Отправка по Enter
messageText.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

// Первичная отрисовка
renderMessages();
