document.addEventListener('DOMContentLoaded', () => {
  initStarCanvas();
  runStorylineSequence();
});

function runStorylineSequence() {
  const line1 = document.getElementById('intro-line-1');
  const line2 = document.getElementById('intro-line-2');
  
  const introContainer = document.getElementById('intro-sequence');
  const videoSection1 = document.getElementById('video-section-1');
  const memoryVideo = document.getElementById('memory-video');

  const transitionMsg = document.getElementById('transition-msg');
  const videoSection2 = document.getElementById('video-section-2');
  const thanksVideo = document.getElementById('thanks-video');

  // Step 1: Intro Text Sequence
  setTimeout(() => line1.classList.add('visible'), 500);
  setTimeout(() => line2.classList.add('visible'), 1500);

  // Step 2: Hide Intro & Reveal Video 1 (Memories)
  setTimeout(() => {
    introContainer.style.transition = 'opacity 1s ease';
    introContainer.style.opacity = '0';

    setTimeout(() => {
      introContainer.classList.add('hidden');
      videoSection1.classList.remove('hidden');

      requestAnimationFrame(() => {
        videoSection1.style.opacity = '1';
        playVideoWithSound(memoryVideo);
      });
    }, 1000);
  }, 3800);

  // Step 3: Video 1 Ends -> Show Transition -> Reveal Video 2 (Thank You)
  memoryVideo.addEventListener('ended', () => {
    videoSection1.style.opacity = '0';

    setTimeout(() => {
      videoSection1.classList.add('hidden');
      transitionMsg.classList.remove('hidden');
      
      requestAnimationFrame(() => { transitionMsg.style.opacity = '1'; });

      // Pause briefly on transition text
      setTimeout(() => {
        transitionMsg.style.opacity = '0';

        setTimeout(() => {
          transitionMsg.classList.add('hidden');
          videoSection2.classList.remove('hidden');

          requestAnimationFrame(() => {
            videoSection2.style.opacity = '1';
            playVideoWithSound(thanksVideo);
          });
        }, 1000);
      }, 2500);
    }, 1000);
  });

  // Step 4: Video 2 Ends -> Show Final Appreciation & Button
  thanksVideo.addEventListener('ended', () => {
    videoSection2.style.opacity = '0';

    setTimeout(() => {
      videoSection2.classList.add('hidden');
      const outroSection = document.getElementById('outro-section');
      const celebrateBtn = document.getElementById('celebrate-btn');

      outroSection.classList.remove('hidden');
      requestAnimationFrame(() => {
        outroSection.style.opacity = '1';
        setTimeout(() => {
          celebrateBtn.classList.remove('hidden');
          celebrateBtn.classList.add('fade-element');
          requestAnimationFrame(() => celebrateBtn.classList.add('visible'));
        }, 1200);
      });
    }, 1000);
  });
}

// Helper to safely play videos with audio
function playVideoWithSound(videoElement) {
  videoElement.muted = false;
  videoElement.volume = 1.0;

  let playPromise = videoElement.play();

  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Fallback: If autoplay with sound is restricted by browser settings,
      // start muted so user can unmute using video controls
      videoElement.muted = true;
      videoElement.play();
    });
  }
}

/* Background Particle Canvas */
function initStarCanvas() {
  const canvas = document.getElementById('star-canvas');
  const ctx = canvas.getContext('2d');
  let width, height, particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.5;
      this.speedY = -(Math.random() * 0.3 + 0.1);
      this.opacity = Math.random() * 0.7 + 0.2;
    }
    update() {
      this.y += this.speedY;
      if (this.y < 0) { this.y = height; this.x = Math.random() * width; }
    }
    draw() {
      ctx.fillStyle = `rgba(160, 210, 255, ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#0088ff';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 70; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}