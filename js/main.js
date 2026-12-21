const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

// Both paths share the same steps up to the /up check. The initial HTML
// doubles as a completed rollback example when scripting is unavailable.
const steps = [...document.querySelectorAll('#steps li')];
const outcomes = steps.map(step => step.querySelector('span').textContent);
const result = document.querySelector('#result');
const rollbackMessage = result.textContent;
const controls = document.querySelector('.triggers');
const buttons = controls.querySelectorAll('button');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let timer;
let broken = true;

function render(completed) {
  const finished = completed === steps.length;
  const check = steps.length - 2;
  const rollback = steps.length - 1;

  steps.forEach((step, index) => {
    let state = 'done';
    let label = outcomes[index];
    if (index > completed) {
      state = 'pending';
      label = '';
    } else if (index === completed) {
      state = 'running';
      label = 'Running';
    } else if (index === check) {
      state = broken ? 'failed' : 'done';
      label = broken ? 'Failed' : 'Passed';
    } else if (index === rollback && !broken) {
      state = 'skipped';
      label = 'Skipped';
    }
    step.dataset.state = state;
    step.querySelector('span').textContent = label;
  });

  if (finished) {
    result.textContent = broken ? rollbackMessage : 'Health check passed. The new release is live.';
    return;
  }
  if (completed === 0) result.textContent = 'Deploying the new release…';
  if (completed === rollback) result.textContent = 'Health check failed. Rolling back…';

  const next = completed === check && !broken ? steps.length : completed + 1;
  timer = setTimeout(() => render(next), completed >= check ? 850 : 460);
}

function simulate(variant) {
  clearTimeout(timer);
  broken = variant === 'broken';
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.run === variant)));
  render(reduceMotion.matches ? steps.length : 0);
}

buttons.forEach(button => button.addEventListener('click', () => simulate(button.dataset.run)));
reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) {
    clearTimeout(timer);
    render(steps.length);
  }
});
render(steps.length);
