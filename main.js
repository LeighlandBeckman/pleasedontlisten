import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

  // ── Animate each section's inner content as it enters/leaves the viewport
  const sections = gsap.utils.toArray('.section-inner');

  sections.forEach((inner) => {
    // Hero section plays immediately on load — no scroll trigger needed
    if (inner.closest('#hero')) {
      gsap.to(inner, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        delay: 0.2
      });
      return;
    }

    // All other sections: fade + slide in on scroll, reverse on scroll back
    gsap.to(inner, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: inner.closest('.section'),
        start: 'top 65%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse',
      }
    });
  });

  // ── Subtle image parallax — the photo breathes slightly as you scroll
  gsap.to('.sticky-image-wrap img', {
    scale: 1.04,
    ease: 'none',
    scrollTrigger: {
      trigger: '.layout',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5
    }
  });

  // ── Nav link active state — highlight which section is in view
  const navLinks = document.querySelectorAll('.site-nav a');

  gsap.utils.toArray('.section').forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 40%',
      end: 'bottom 40%',
      onEnter: () => setActive(section.id),
      onEnterBack: () => setActive(section.id),
    });
  });

  function setActive(id) {
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.style.opacity = isActive ? '1' : '0.4';
    });
  }

});
