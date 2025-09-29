function download() {
  alert("Simulação de download do WhatsApp para Windows.");
}

// Pesquisa de chats
const search = document.getElementById('search');
const chats = document.querySelectorAll('.chat');

search.addEventListener('input', () => {
  const q = search.value.toLowerCase();
  chats.forEach(chat => {
    chat.style.display = chat.dataset.name.toLowerCase().includes(q) ? 'flex' : 'none';
  });
});

// Troca de abas
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});
const icons = document.querySelectorAll('.sidebar-icons .icon');

icons.forEach(icon => {
  icon.addEventListener('click', () => {
    icons.forEach(i => i.classList.remove('active')); // tira ativo de todos
    icon.classList.add('active'); // ativa o clicado
  });
});
