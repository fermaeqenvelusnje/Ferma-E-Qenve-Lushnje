(function() {
'use strict';

/* ===== LANGUAGE TOGGLE ===== */
let currentLang = 'al';

function setLanguage(lang) {
currentLang = lang;
const elements = document.querySelectorAll('[data-al][data-en]');
elements.forEach(function(el) {
const text = lang === 'al' ? el.getAttribute('data-al') : el.getAttribute('data-en');
if (text) el.textContent = text;
});
document.documentElement.lang = lang === 'al' ? 'sq' : 'en';
const btn = document.getElementById('langToggle');
if (lang === 'al') {
btn.textContent = '🌐 AL / EN';
} else {
btn.textContent = ' EN / AL';
}
}

document.getElementById('langToggle').addEventListener('click', function() {
setLanguage(currentLang === 'al' ? 'en' : 'al');
});

/* ===== STICKY NAV ===== */
var navbar = document.getElementById('navbar');
var scrollThreshold = 80;

function handleScroll() {
if (window.scrollY > scrollThreshold) {
navbar.classList.add('scrolled');
} else {
navbar.classList.remove('scrolled');
}
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ===== HAMBURGER ===== */
var hamburger = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
hamburger.classList.toggle('active');
navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(function(link) {
link.addEventListener('click', function() {
hamburger.classList.remove('active');
navLinks.classList.remove('open');
});
});

/* ===== FLOATING PAWS ===== */
var pawsContainer = document.getElementById('floatingPaws');

function createPawParticle() {
var paw = document.createElement('div');
paw.classList.add('paw-particle');

var size = Math.random() * 24 + 12;
var left = Math.random() * 100;
var duration = Math.random() * 12 + 10;
var delay = Math.random() * 8;
var isGold = Math.random() > 0.5;

paw.style.cssText = 'left:' + left + '%;width:' + size + 'px;height:' + size + 'px;animation-duration:' + duration + 's;animation-delay:' + delay + 's;';

paw.innerHTML = '<svg viewBox="0 0 64 64" fill="' + (isGold ? '#E09F3E' : '#3D1C02') + '" width="100%" height="100%"><ellipse cx="32" cy="36" rx="14" ry="12"/><ellipse cx="18" cy="22" rx="7" ry="8" transform="rotate(-15 18 22)"/><ellipse cx="46" cy="22" rx="7" ry="8" transform="rotate(15 46 22)"/><ellipse cx="12" cy="34" rx="6" ry="7" transform="rotate(-20 12 34)"/><ellipse cx="52" cy="34" rx="6" ry="7" transform="rotate(20 52 34)"/></svg>';

pawsContainer.appendChild(paw);

setTimeout(function() {
if (paw.parentNode) paw.parentNode.removeChild(paw);
}, (duration + delay) * 1000);
}

// Create initial batch
for (var i = 0; i < 12; i++) {
createPawParticle();
}

// Keep creating
setInterval(createPawParticle, 2500);

/* ===== INTERSECTION OBSERVER ===== */
var fadeEls = document.querySelectorAll('.fade-up');

if ('IntersectionObserver' in window) {
var observer = new IntersectionObserver(function(entries) {
entries.forEach(function(entry) {
if (entry.isIntersecting) {
entry.target.classList.add('visible');
observer.unobserve(entry.target);
}
});
}, {
threshold: 0.1,
rootMargin: '0px 0px -40px 0px'
});

fadeEls.forEach(function(el) {
observer.observe(el);
});
} else {
fadeEls.forEach(function(el) {
el.classList.add('visible');
});
}

/* ===== SMOOTH SCROLL FOR ANCHORS ===== */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
anchor.addEventListener('click', function(e) {
var targetId = this.getAttribute('href');
if (targetId === '#') return;
var target = document.querySelector(targetId);
if (target) {
e.preventDefault();
target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
});

})();