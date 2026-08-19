// Comments & Replies Handler

document.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('submit', (e) => {
    const commentForm = e.target.closest('.comment-form');
    if (commentForm) {
      e.preventDefault();
      const postId = commentForm.dataset.postId;
      const formData = new FormData(commentForm);

      fetch(`/comments/add/${postId}/`, {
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
          const input = commentForm.querySelector('input[name="content"]');
          if (input) input.value = '';

          const commentHTML = `
            <div class="d-flex gap-2 mb-3 align-items-start ${data.parent_id ? 'comment-reply-box' : ''}">
              <img src="${data.author_avatar}" class="avatar-sm rounded-circle" alt="">
              <div class="bg-surface-elevated p-2 rounded-3 flex-grow-1">
                <div class="d-flex justify-content-between align-items-center">
                  <a href="${data.author_url}" class="fw-bold text-body text-decoration-none">@${data.author_username}</a>
                  <span class="text-muted small">${data.created_at}</span>
                </div>
                <p class="mb-0 text-body small mt-1">${data.content}</p>
              </div>
            </div>
          `;

          if (data.parent_id) {
            const replyContainer = document.getElementById(`replies-container-${data.parent_id}`);
            if (replyContainer) replyContainer.insertAdjacentHTML('beforeend', commentHTML);
          } else {
            const commentsContainer = document.getElementById(`comments-list-${postId}`);
            if (commentsContainer) commentsContainer.insertAdjacentHTML('afterbegin', commentHTML);
          }
        }
      });
    }
  });

  // Reply Toggle Accordion
  document.addEventListener('click', (e) => {
    const replyTrigger = e.target.closest('.reply-trigger-btn');
    if (replyTrigger) {
      const commentId = replyTrigger.dataset.commentId;
      const replyFormBox = document.getElementById(`reply-form-box-${commentId}`);
      if (replyFormBox) {
        replyFormBox.classList.toggle('d-none');
      }
    }

    // Comment Like Toggle
    const commentLikeBtn = e.target.closest('.comment-like-btn');
    if (commentLikeBtn) {
      const commentId = commentLikeBtn.dataset.commentId;
      fetch(`/comments/like/${commentId}/`, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRFToken': getCSRFToken()
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          const countBadge = commentLikeBtn.querySelector('.comment-likes-count');
          if (countBadge) countBadge.innerText = data.likes_count;
          if (data.liked) {
            commentLikeBtn.classList.add('text-danger');
          } else {
            commentLikeBtn.classList.remove('text-danger');
          }
        }
      });
    }
  });
});
