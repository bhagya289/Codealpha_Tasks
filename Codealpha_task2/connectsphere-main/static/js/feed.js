// Feed, Reactions, & Post Interactions

document.addEventListener('DOMContentLoaded', () => {
  // Post Creation via AJAX
  const postForm = document.getElementById('ajax-post-form');
  if (postForm) {
    postForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(postForm);

      fetch('/posts/create/', {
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
          location.reload();
        } else {
          alert(data.message || 'Error creating post.');
        }
      });
    });
  }

  // Multi-Reaction Click Delegate
  document.addEventListener('click', (e) => {
    const reactBtn = e.target.closest('.reaction-emoji-btn');
    if (reactBtn) {
      const postId = reactBtn.dataset.postId;
      const reactionType = reactBtn.dataset.reactionType;

      const formData = new FormData();
      formData.append('reaction_type', reactionType);

      fetch(`/reactions/toggle/${postId}/`, {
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
          const mainBtn = document.getElementById(`reaction-main-btn-${postId}`);
          const countBadge = document.getElementById(`reaction-count-${postId}`);

          if (mainBtn) {
            if (data.user_reaction) {
              mainBtn.innerHTML = `<span class="fs-5">${data.user_emoji}</span> <span class="fw-bold text-capitalize">${data.user_reaction}</span>`;
            } else {
              mainBtn.innerHTML = `<i class="bi bi-hand-thumbs-up fs-5"></i> <span>Like</span>`;
            }
          }

          if (countBadge) {
            countBadge.innerText = data.total_count;
          }
        }
      });
    }

    // Toggle Save Post Delegate
    const saveBtn = e.target.closest('.save-post-btn');
    if (saveBtn) {
      const postId = saveBtn.dataset.postId;
      fetch(`/posts/${postId}/save/`, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRFToken': getCSRFToken()
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          if (data.saved) {
            saveBtn.innerHTML = '<i class="bi bi-bookmark-fill text-primary fs-5"></i>';
          } else {
            saveBtn.innerHTML = '<i class="bi bi-bookmark fs-5"></i>';
          }
        }
      });
    }

    // Toggle Pin Post Delegate
    const pinBtn = e.target.closest('.pin-post-btn');
    if (pinBtn) {
      const postId = pinBtn.dataset.postId;
      fetch(`/posts/${postId}/pin/`, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRFToken': getCSRFToken()
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          location.reload();
        }
      });
    }

    // Follow/Unfollow Button Delegate
    const followBtn = e.target.closest('.follow-toggle-btn');
    if (followBtn) {
      const username = followBtn.dataset.username;
      fetch(`/followers/toggle/${username}/`, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRFToken': getCSRFToken()
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          if (data.is_following) {
            followBtn.classList.remove('btn-primary');
            followBtn.classList.add('btn-outline-secondary');
            followBtn.innerText = 'Following';
          } else {
            followBtn.classList.remove('btn-outline-secondary');
            followBtn.classList.add('btn-primary');
            followBtn.innerText = '+ Follow';
          }

          const countSpan = document.getElementById(`followers-count-${username}`);
          if (countSpan) countSpan.innerText = data.followers_count;
        }
      });
    }
  });
});
