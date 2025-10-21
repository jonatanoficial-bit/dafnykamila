/*
 * script.js
 *
 * This file contains small interactive behaviours for the
 * Dafny Kamila website. It handles the mobile navigation
 * toggle and a simple lightbox for the gallery page.
 */

// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('nav ul');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navList.classList.toggle('open');
    });
  }

  // Lightbox for gallery
  const galleryImages = document.querySelectorAll('.gallery-grid img');
  const lightbox = document.createElement('div');
  lightbox.classList.add('lightbox');
  document.body.appendChild(lightbox);

  const lightboxImg = document.createElement('img');
  lightbox.appendChild(lightboxImg);

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });
});