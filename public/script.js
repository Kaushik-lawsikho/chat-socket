(() => {
  const socket = io();

  const statusEl = document.getElementById('status');
  const inboxEl = document.getElementById('inbox');
  const nameEl = document.getElementById('name');
  const inputEl = document.getElementById('message');
  const sendEl = document.getElementById('send');
  const youIdEl = document.getElementById('you-id');

  function formatTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch { return ''; }
  }

  function createMessageElement(msg, isMe) {
    const wrapper = document.createElement('div');
    wrapper.className = `msg${isMe ? ' me' : ''}`;

    const avatar = document.createElement('div');
    avatar.className = 'avatar';

    const bubble = document.createElement('div');
    bubble.className = 'bubble';

    const meta = document.createElement('div');
    meta.className = 'meta';

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = msg.name || 'Guest';

    const time = document.createElement('div');
    time.className = 'time';
    time.textContent = formatTime(msg.time);

    meta.appendChild(name);
    meta.appendChild(time);

    const text = document.createElement('div');
    text.className = 'text';
    text.textContent = msg.text;

    bubble.appendChild(meta);
    bubble.appendChild(text);

    wrapper.appendChild(avatar);
    wrapper.appendChild(bubble);

    return wrapper;
  }

  function createSystemElement(info) {
    const el = document.createElement('div');
    el.className = 'sys';
    const action = info.type === 'join' ? 'joined' : 'left';
    el.textContent = `${formatTime(info.time)} · A user ${action}`;
    return el;
  }

  function scrollToBottom() {
    inboxEl.scrollTop = inboxEl.scrollHeight;
  }

  socket.on('connect', () => {
    statusEl.textContent = 'Connected';
    statusEl.style.color = '#2ecc71';
    youIdEl.textContent = socket.id;
  });

  socket.on('disconnect', () => {
    statusEl.textContent = 'Disconnected';
    statusEl.style.color = '#ff5252';
  });

  socket.on('system:info', (info) => {
    inboxEl.appendChild(createSystemElement(info));
    scrollToBottom();
  });

  socket.on('chat:message', (msg) => {
    const isMe = msg.id === socket.id;
    inboxEl.appendChild(createMessageElement(msg, isMe));
    scrollToBottom();
  });

  function sendMessage() {
    const text = (inputEl.value || '').trim();
    if (!text) return;
    const name = (nameEl.value || '').trim().slice(0, 40);
    socket.emit('chat:message', { name, text });
    inputEl.value = '';
    inputEl.focus();
  }

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });

  sendEl.addEventListener('click', sendMessage);
})();


