// Instagram-Style Stories Player Modal

document.addEventListener('DOMContentLoaded', () => {
  const storyCircles = document.querySelectorAll('.story-circle');
  const storyModalEl = document.getElementById('storyPlayerModal');

  if (storyModalEl && storyCircles.length > 0) {
    let activeUserIndex = 0;
    let activeStoryIndex = 0;
    let userStoriesData = [];
    let progressTimer = null;

    // Fetch active stories list
    fetch('/stories/api/active/')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          userStoriesData = data.user_stories;
        }
      });

    storyCircles.forEach((circle, index) => {
      circle.addEventListener('click', () => {
        activeUserIndex = index;
        activeStoryIndex = 0;
        openStoryPlayer();
      });
    });

    function openStoryPlayer() {
      if (!userStoriesData || userStoriesData.length === 0) return;
      const modal = new bootstrap.Modal(storyModalEl);
      modal.show();
      renderStory();
    }

    function renderStory() {
      clearInterval(progressTimer);
      const currentUser = userStoriesData[activeUserIndex];
      if (!currentUser) return;
      const currentStory = currentUser.stories[activeStoryIndex];
      if (!currentStory) return;

      document.getElementById('story-player-avatar').src = currentUser.avatar_url;
      document.getElementById('story-player-user').innerText = currentUser.full_name;
      document.getElementById('story-player-time').innerText = currentStory.created_at;
      document.getElementById('story-player-caption').innerText = currentStory.caption || '';

      const mediaContainer = document.getElementById('story-player-media');
      if (currentStory.is_video) {
        mediaContainer.innerHTML = `<video src="${currentStory.media_url}" autoplay playsinline class="w-100 h-100 object-fit-cover"></video>`;
      } else {
        mediaContainer.innerHTML = `<img src="${currentStory.media_url}" class="w-100 h-100 object-fit-cover" alt="">`;
      }

      // Record View API
      fetch(`/stories/api/view/${currentStory.id}/`);

      // Progress Bar Animation (5 seconds per story)
      const progressBar = document.getElementById('story-progress-bar');
      let width = 0;
      progressBar.style.width = '0%';
      progressTimer = setInterval(() => {
        width += 2;
        progressBar.style.width = `${width}%`;
        if (width >= 100) {
          clearInterval(progressTimer);
          nextStory();
        }
      }, 100);
    }

    function nextStory() {
      const currentUser = userStoriesData[activeUserIndex];
      if (activeStoryIndex < currentUser.stories.length - 1) {
        activeStoryIndex++;
        renderStory();
      } else if (activeUserIndex < userStoriesData.length - 1) {
        activeUserIndex++;
        activeStoryIndex = 0;
        renderStory();
      } else {
        const modal = bootstrap.Modal.getInstance(storyModalEl);
        if (modal) modal.hide();
      }
    }

    const nextBtn = document.getElementById('story-next-btn');
    const prevBtn = document.getElementById('story-prev-btn');

    if (nextBtn) nextBtn.addEventListener('click', nextStory);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (activeStoryIndex > 0) {
          activeStoryIndex--;
          renderStory();
        }
      });
    }

    storyModalEl.addEventListener('hidden.bs.modal', () => {
      clearInterval(progressTimer);
    });
  }
});
