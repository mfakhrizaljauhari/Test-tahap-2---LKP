// Sticky navbar elevation on scroll
const nav = document.querySelector('.navbar');
const onScroll = () => {
  nav.classList.toggle('navbar--scrolled', window.scrollY > 8);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Simple mobile nav toggle (expands links below navbar)
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const isOpen = links.style.display === 'flex';
  links.style.cssText = isOpen
    ? 'display:none;'
    : 'display:flex; position:absolute; top:100%; left:0; right:0; flex-direction:column; background:#fff; padding:12px; border-bottom:1px solid #EBE6F5; gap:2px;';
});
