import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Hero Parallax
  gsap.to('.layer-1', {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to('.layer-2', {
    yPercent: -20,
    rotation: 15,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // 2. Panel Reveals
  const panels = gsap.utils.toArray('.panel:not(#hero)');
  
  panels.forEach((panel) => {
    const content = panel.querySelector('.content');
    
    // Aggressive snap and pop for content
    gsap.fromTo(content, 
      { autoAlpha: 0, scale: 0.8, y: 50 },
      {
        duration: 0.6,
        autoAlpha: 1, 
        scale: 1, 
        y: 0,
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: panel,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // 3. "Please Leave" button panic mode
  const leaveBtn = document.querySelector('.leave-btn');
  const panicAnim = gsap.to(leaveBtn, {
    x: "random(-8, 8)",
    y: "random(-8, 8)",
    rotation: "random(-3, 3)",
    duration: 0.1,
    repeat: -1,
    yoyo: true,
    ease: "none",
    paused: true
  });

  leaveBtn.addEventListener('mouseenter', () => {
    panicAnim.play();
    leaveBtn.innerText = "SERIOUSLY GO";
  });
  
  leaveBtn.addEventListener('mouseleave', () => {
    panicAnim.pause();
    gsap.to(leaveBtn, {x: 0, y: 0, rotation: 0, duration: 0.2});
    leaveBtn.innerText = "Please Leave";
  });
  
  leaveBtn.addEventListener('click', () => {
    alert("You were warned. We are taking you nowhere.");
    window.location.href = "about:blank";
  });
});
