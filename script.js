const USERNAME = 'your-username'; // change this

const list = document.querySelector('#repo-list');
const statusText = document.querySelector('#repo-status');
const filter = document.querySelector('#language-filter');
const toggle = document.querySelector('#theme-toggle');
let repos = [];

function addText(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
  return el;
}

function render() {
  const shown = repos.filter(r => !filter.value || r.language === filter.value);
  list.replaceChildren(...shown.map(repo => {
    const card = document.createElement('article');
    card.className = 'repo-card';
    addText(card, 'h3', repo.name);
    addText(card, 'p', repo.description || 'No description yet');
    addText(card, 'p', `${repo.language || 'No language listed'} | ★ ${repo.stargazers_count}`);
    addText(card, 'a', 'View repository').href = repo.html_url;
    return card;
  }));
}

async function loadRepos() {
  try {
    const response = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    repos = await response.json();
    repos.sort((a, b) => b.stargazers_count - a.stargazers_count || b.updated_at.localeCompare(a.updated_at));

    const languages = [...new Set(repos.map(r => r.language).filter(Boolean))].sort();
    languages.forEach(language => filter.add(new Option(language, language)));

    statusText.textContent = repos.length ? '' : 'No public repositories yet.';
    render();
  } catch (error) {
    console.error(error);
    statusText.textContent = 'Could not load repositories. Please try again later.';
  }
}

function updateToggle() {
  toggle.textContent = document.body.classList.contains('dark') ? 'Light mode' : 'Dark mode';
}

toggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
  updateToggle();
});

filter.addEventListener('change', render);
updateToggle();
loadRepos();
