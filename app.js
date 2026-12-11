const services = {
  transform: { kicker: 'REIMAGINE WHAT’S POSSIBLE', title: 'Your existing software.\nA smarter next chapter.', description: 'Turn systems that slow you down into platforms that move you forward. We bring AI into your workflows, modernize existing applications, and connect the tools your business relies on.', features: ['AI-enabled workflow automation', 'Legacy application modernization', 'Connected systems and integrations'], cta: 'Talk about your transformation', select: 'Software transformation' },
  custom: { kicker: 'BUILT AROUND YOUR BUSINESS', title: 'Your vision.\nPurpose-built software.', description: 'Create the software your business actually needs. From internal tools to customer-facing products, we combine AI-assisted development with thoughtful engineering to bring your ideas to life.', features: ['Custom business applications', 'AI assistants and intelligent workflows', 'Product prototypes and MVPs'], cta: 'Explore your software idea', select: 'Custom software development' },
  learning: { kicker: 'MAKE KNOWLEDGE GO FURTHER', title: 'Smarter learning.\nMore capable people.', description: 'Turn expertise into engaging learning experiences. We build AI-based training and educational systems that help people develop skills and find the knowledge they need.', features: ['Personalized learning experiences', 'Interactive training and knowledge tools', 'Learning progress and assessment insights'], cta: 'Discuss your learning platform', select: 'Training & education' },
  mobile: { kicker: 'INTELLIGENCE ON THE MOVE', title: 'Better experiences.\nWherever work happens.', description: 'Put useful AI capabilities in your users’ hands. We develop mobile platforms that simplify tasks, connect people with information, and support work beyond the desk.', features: ['Custom mobile experiences', 'AI-powered assistance and search', 'Connected mobile business workflows'], cta: 'Explore your mobile platform', select: 'AI-enhanced mobile platforms' },
  analytics: { kicker: 'TURN INFORMATION INTO DIRECTION', title: 'Less reporting friction.\nMore informed decisions.', description: 'Make your business data easier to understand and act on. We build AI-based analytics and reporting solutions that bring relevant information into a clear, useful view.', features: ['Business dashboards and visual reporting', 'Automated reporting workflows', 'AI-assisted data exploration and insights'], cta: 'Put your data to work', select: 'Analytics & reporting' }
};
const tabs = [...document.querySelectorAll('[data-service]')];
function activate(tab, focus = false) {
  const service = services[tab.dataset.service];
  tabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
  document.querySelector('#service-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('#service-kicker').textContent = service.kicker;
  document.querySelector('#service-title').replaceChildren(...service.title.split('\n').flatMap((line, i) => i ? [document.createElement('br'), document.createTextNode(line)] : [document.createTextNode(line)]));
  document.querySelector('#service-description').textContent = service.description;
  document.querySelector('#service-features').replaceChildren(...service.features.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  document.querySelector('#service-cta').firstChild.textContent = service.cta + ' ';
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => { tab.addEventListener('click', () => activate(tab)); tab.addEventListener('keydown', event => { let next; if (event.key === 'ArrowDown') next = (i + 1) % tabs.length; if (event.key === 'ArrowUp') next = (i + tabs.length - 1) % tabs.length; if (event.key === 'Home') next = 0; if (event.key === 'End') next = tabs.length - 1; if (next !== undefined) { event.preventDefault(); activate(tabs[next], true); } }); });
document.querySelector('#service-cta').addEventListener('click', () => { const active = tabs.find(tab => tab.getAttribute('aria-selected') === 'true'); document.querySelector('[name=service]').value = services[active.dataset.service].select; });
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#security-cta').addEventListener('click', () => {
  document.querySelector('[name=service]').value = 'Security & FedRAMP readiness';
});
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company') || 'Not provided'}\nService: ${data.get('service')}\n\n${data.get('message')}`;
  window.location.href = `mailto:sales@merlinanalyticsgroup.com?subject=${encodeURIComponent('Project inquiry: ' + data.get('service'))}&body=${encodeURIComponent(body)}`;
  document.querySelector('#form-status').textContent = 'Your email app will open with your project details. Send the email there to complete your inquiry. You can also email sales@merlinanalyticsgroup.com directly.';
});
