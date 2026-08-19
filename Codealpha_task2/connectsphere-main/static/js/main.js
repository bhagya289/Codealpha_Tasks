// ConnectSphere Core Client Logic

document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle Logic
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const storedTheme = localStorage.getItem('cs_theme') || 'light';
  document.documentElement.setAttribute('data-bs-theme', storedTheme);

  if (themeToggleBtn) {
    updateThemeIcon(storedTheme);
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-bs-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-bs-theme', newTheme);
      localStorage.setItem('cs_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    if (theme === 'dark') {
      themeToggleBtn.innerHTML = '<i class="bi bi-sun-fill text-warning fs-5"></i>';
    } else {
      themeToggleBtn.innerHTML = '<i class="bi bi-moon-stars-fill text-dark fs-5"></i>';
    }
  }

  // Live Autocomplete Search Dropdown
  const searchInput = document.getElementById('navbar-search-input');
  const searchDropdown = document.getElementById('search-results-dropdown');

  if (searchInput && searchDropdown) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      const query = e.target.value.trim();
      if (query.length < 2) {
        searchDropdown.style.display = 'none';
        return;
      }

      debounceTimer = setTimeout(() => {
        fetch(`/search/api/autocomplete/?q=${encodeURIComponent(query)}`)
          .then(res => res.json())
          .then(data => {
            let html = '';
            if (data.users.length > 0) {
              html += `<div class="p-2 text-uppercase text-muted fw-bold small">Users</div>`;
              data.users.forEach(u => {
                html += `
                  <a href="${u.url}" class="dropdown-item d-flex align-items-center gap-2 p-2">
                    <img src="${u.avatar_url}" class="avatar-sm rounded-circle" alt="">
                    <div>
                      <div class="fw-bold text-body">${u.full_name}</div>
                      <div class="text-muted small">@${u.username}</div>
                    </div>
                  </a>
                `;
              });
            }

            if (data.hashtags.length > 0) {
              html += `<div class="p-2 text-uppercase text-muted fw-bold small border-top">Hashtags</div>`;
              data.hashtags.forEach(h => {
                html += `
                  <a href="${h.url}" class="dropdown-item d-flex align-items-center justify-content-between p-2">
                    <span class="fw-bold text-primary">${h.name}</span>
                    <span class="badge bg-secondary rounded-pill">${h.count} posts</span>
                  </a>
                `;
              });
            }

            if (!html) {
              html = `<div class="p-3 text-muted text-center">No results found for "${query}"</div>`;
            }

            searchDropdown.innerHTML = html;
            searchDropdown.style.display = 'block';
          });
      }, 300);
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.style.display = 'none';
      }
    });
  }
});

// Helper for CSRF Token in AJAX Fetch calls
function getCSRFToken() {
  const csrfInput = document.querySelector('[name=csrfmiddlewaretoken]');
  if (csrfInput) return csrfInput.value;
  const cookieValue = document.cookie.split('; ').find(row => row.startsWith('csrftoken='));
  return cookieValue ? cookieValue.split('=')[1] : '';
}
