// Simple SPA navigation & state handling
document.addEventListener('DOMContentLoaded', () => {
  const navDashboard = document.getElementById('nav-dashboard');
  const navTests = document.getElementById('nav-tests');
  const viewDashboard = document.getElementById('view-dashboard');
  const viewTests = document.getElementById('view-tests');
  const totalTestsEl = document.getElementById('total-tests');
  const lastRunEl = document.getElementById('last-run');

  function switchView(view) {
    if (view === 'dashboard') {
      viewDashboard.classList.remove('hidden');
      viewTests.classList.add('hidden');
      navDashboard.classList.add('active');
      navTests.classList.remove('active');
    } else {
      viewDashboard.classList.add('hidden');
      viewTests.classList.remove('hidden');
      navDashboard.classList.remove('active');
      navTests.classList.add('active');
    }
  }

  navDashboard.addEventListener('click', e => {e.preventDefault(); switchView('dashboard');});
  navTests.addEventListener('click', e => {e.preventDefault(); switchView('tests'); loadRunner();});

  // State: store test cases summary in localStorage
  function updateStats() {
    const tests = JSON.parse(localStorage.getItem('apiTests') || '[]');
    totalTestsEl.textContent = tests.length;
    if (tests.length) {
      const last = tests[tests.length - 1];
      lastRunEl.textContent = new Date(last.timestamp).toLocaleString();
    } else {
      lastRunEl.textContent = '-';
    }
  }

  updateStats();

  async function loadRunner() {
    const container = document.getElementById('runner-container');
    container.innerHTML = '<p>Fetching runner...</p>';
    try {
      const response = await fetch('https://raw.githubusercontent.com/qtnt2xxx-wq/micro-saas-test-suite-runner/main/index.html');
      const html = await response.text();
      container.innerHTML = html;
      const cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = 'https://raw.githubusercontent.com/qtnt2xxx-wq/micro-saas-test-suite-runner/main/styles.css';
      document.head.appendChild(cssLink);
      const script = document.createElement('script');
      script.src = 'https://raw.githubusercontent.com/qtnt2xxx-wq/micro-saas-test-suite-runner/main/script.js';
      document.body.appendChild(script);
    } catch (err) {
      container.innerHTML = '<p>Failed to load runner.</p>';
    }
  }
});
