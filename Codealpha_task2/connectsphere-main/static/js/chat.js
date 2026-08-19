// Real-time Chat Engine (Polling + WebSocket compatible)

document.addEventListener('DOMContentLoaded', () => {
  const chatThread = document.getElementById('chat-messages-thread');
  const chatForm = document.getElementById('chat-send-form');

  if (chatThread && chatForm) {
    const otherUsername = chatForm.dataset.otherUser;
    let lastMsgId = parseInt(chatThread.dataset.lastId || '0');

    // Auto Scroll to Bottom
    scrollToBottom();

    // Poll for new messages every 3 seconds
    setInterval(() => {
      fetch(`/chat/api/get/${otherUsername}/?last_id=${lastMsgId}`)
        .then(res => res.json())
        .then(data => {
          if (data.status === 'success' && data.messages.length > 0) {
            data.messages.forEach(msg => {
              appendMessage(msg);
              lastMsgId = Math.max(lastMsgId, msg.id);
            });
            scrollToBottom();
          }
        });
    }, 3000);

    // Send Message AJAX
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(chatForm);

      fetch(`/chat/api/send/${otherUsername}/`, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRFToken': getCSRFToken()
        },
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          chatForm.reset();
          appendMessage({
            id: data.message_id,
            sender: data.sender,
            content: data.content,
            image_url: data.image_url,
            created_at: data.created_at
          });
          lastMsgId = Math.max(lastMsgId, data.message_id);
          scrollToBottom();
        }
      });
    });

    function appendMessage(msg) {
      const isSelf = msg.sender !== otherUsername;
      const html = `
        <div class="d-flex mb-3 ${isSelf ? 'justify-content-end' : 'justify-content-start'}">
          <div class="p-3 rounded-4 ${isSelf ? 'bg-primary text-white' : 'bg-surface-elevated text-body'}" style="max-width: 75%;">
            ${msg.content ? `<p class="mb-1">${msg.content}</p>` : ''}
            ${msg.image_url ? `<img src="${msg.image_url}" class="img-fluid rounded mb-1" style="max-height: 200px;" alt="">` : ''}
            <div class="small opacity-75 text-end">${msg.created_at}</div>
          </div>
        </div>
      `;
      chatThread.insertAdjacentHTML('beforeend', html);
    }

    function scrollToBottom() {
      chatThread.scrollTop = chatThread.scrollHeight;
    }
  }
});
