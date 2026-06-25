import './index.css';

// ==========================================
// 1. MOBILE MENU TOGGLE
// ==========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn') as HTMLButtonElement | null;
const mobileMenu = document.getElementById('mobile-menu') as HTMLElement | null;

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileMenu.classList.toggle('hidden');
  });

  // Close menu on click outside
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (mobileMenu && !mobileMenu.contains(target) && target !== mobileMenuBtn) {
      mobileMenu.classList.add('hidden');
    }
  });

  // Close mobile menu on links click
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// ==========================================
// 2. HEADER SHIFT ON SCROLL
// ==========================================
const headerNav = document.getElementById('header-nav') as HTMLElement | null;

window.addEventListener('scroll', () => {
  if (headerNav) {
    if (window.scrollY > 50) {
      headerNav.classList.remove('bg-transparent', 'py-4');
      headerNav.classList.add('bg-[#FAF6F0]/90', 'shadow-md', 'backdrop-blur-md', 'py-3');
    } else {
      headerNav.classList.remove('bg-[#FAF6F0]/90', 'shadow-md', 'backdrop-blur-md', 'py-3');
      headerNav.classList.add('bg-transparent', 'py-4');
    }
  }
});

// ==========================================
// 3. ON-SCROLL REVEAL ANIMATIONS
// ==========================================
const scrollElements = document.querySelectorAll('.scroll-trigger');

const elementInViewport = (el: Element, dividend = 1) => {
  const elementTop = el.getBoundingClientRect().top;
  return (
    elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
  );
};

const displayScrollElement = (element: Element) => {
  element.classList.add('active');
};

const hideScrollElement = (element: Element) => {
  element.classList.remove('active');
};

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInViewport(el, 1.1)) {
      displayScrollElement(el);
    }
  });
};

// Check on load
window.addEventListener('load', () => {
  handleScrollAnimation();
});

// Check on scroll
window.addEventListener('scroll', () => {
  handleScrollAnimation();
});

// ==========================================
// 4. FLOATING GOLDEN SPARKLES CANVAS (Hero)
// ==========================================
const sparklesCanvas = document.getElementById('sparkles-canvas') as HTMLCanvasElement | null;
if (sparklesCanvas) {
  const ctx = sparklesCanvas.getContext('2d');
  if (ctx) {
    let animationFrameId: number;
    let sparkles: Array<Sparkle> = [];

    interface Sparkle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      opacitySpeed: number;
    }

    const resizeCanvas = () => {
      if (sparklesCanvas) {
        sparklesCanvas.width = sparklesCanvas.parentElement?.offsetWidth || window.innerWidth;
        sparklesCanvas.height = sparklesCanvas.parentElement?.offsetHeight || window.innerHeight;
      }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const createSparkle = (): Sparkle => {
      const parentWidth = sparklesCanvas.width;
      const parentHeight = sparklesCanvas.height;
      return {
        x: Math.random() * parentWidth,
        y: parentHeight + Math.random() * 50,
        size: Math.random() * 2.5 + 0.5,
        speedY: -(Math.random() * 0.6 + 0.2),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.7 + 0.2,
        opacitySpeed: Math.random() * 0.005 + 0.002
      };
    };

    // Populate initial sparkles across height
    const initSparklesCount = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < initSparklesCount; i++) {
      const sparkle = createSparkle();
      sparkle.y = Math.random() * sparklesCanvas.height; // spread them initially
      sparkles.push(sparkle);
    }

    const animateSparkles = () => {
      ctx.clearRect(0, 0, sparklesCanvas.width, sparklesCanvas.height);

      // Randomly spawn new sparkles
      if (sparkles.length < initSparklesCount && Math.random() < 0.1) {
        sparkles.push(createSparkle());
      }

      sparkles.forEach((sparkle, index) => {
        sparkle.y += sparkle.speedY;
        sparkle.x += sparkle.speedX;
        sparkle.opacity -= sparkle.opacitySpeed;

        // Reset offscreen or faded out
        if (sparkle.y < -10 || sparkle.opacity <= 0 || sparkle.x < -10 || sparkle.x > sparklesCanvas.width + 10) {
          sparkles[index] = createSparkle();
        } else {
          ctx.beginPath();
          ctx.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2);
          // Beautiful champagne/rose gold color
          ctx.fillStyle = `rgba(196, 143, 122, ${sparkle.opacity})`;
          ctx.shadowBlur = sparkle.size * 2;
          ctx.shadowColor = '#D4AF37';
          ctx.fill();
        }
      });

      // Clear shadows for normal canvas operations elsewhere
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animateSparkles);
    };

    animateSparkles();
  }
}

// ==========================================
// 5. INTERACTIVE CONFETTI GENERATOR (Name Wall)
// ==========================================
const confettiCanvas = document.getElementById('confetti-canvas') as HTMLCanvasElement | null;
const formandasSection = document.getElementById('formandas') as HTMLElement | null;

if (confettiCanvas && formandasSection) {
  const ctx = confettiCanvas.getContext('2d');
  if (ctx) {
    let particles: Array<ConfettiParticle> = [];
    let confettiFrameId: number;

    interface ConfettiParticle {
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
      gravity: number;
      friction: number;
      opacity: number;
      fadeSpeed: number;
    }

    const resizeConfettiCanvas = () => {
      if (confettiCanvas && formandasSection) {
        confettiCanvas.width = formandasSection.offsetWidth;
        confettiCanvas.height = formandasSection.offsetHeight;
      }
    };

    window.addEventListener('resize', resizeConfettiCanvas);
    resizeConfettiCanvas();

    const confettiColors = [
      '#C48F7A', // Rose gold
      '#D4AF37', // Gold
      '#F3E5AB', // Vanilla champagne
      '#1E293B', // Slate
      '#3B82F6', // Blue accent
      '#EC4899', // Pink
      '#10B981', // Emerald
      '#8B5CF6'  // Violet
    ];

    const spawnConfetti = (originX: number, originY: number) => {
      const count = 45;
      for (let i = 0; i < count; i++) {
        // High initial upward velocity
        const angle = Math.PI * 1.5 + (Math.random() - 0.5) * 1.0; // angled upward
        const force = Math.random() * 8 + 4;
        
        particles.push({
          x: originX,
          y: originY,
          size: Math.random() * 8 + 4,
          color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
          speedX: Math.cos(angle) * force,
          speedY: Math.sin(angle) * force,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
          gravity: 0.25,
          friction: 0.98,
          opacity: 1.0,
          fadeSpeed: Math.random() * 0.015 + 0.008
        });
      }
    };

    const updateAndRenderConfetti = () => {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

      particles.forEach((p, index) => {
        // Apply physics
        p.speedX *= p.friction;
        p.speedY += p.gravity;
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.fadeSpeed;

        if (p.opacity <= 0) {
          particles.splice(index, 1);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          
          // Draw rectangle confetti pieces
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      });

      confettiFrameId = requestAnimationFrame(updateAndRenderConfetti);
    };

    updateAndRenderConfetti();

    // Attach click listener to each name card
    const nameCards = document.querySelectorAll('.name-card');
    nameCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        const mouseEvent = e as MouseEvent;
        
        // Find click relative coordinates within the formandas section
        const sectionRect = formandasSection.getBoundingClientRect();
        const clickX = mouseEvent.clientX - sectionRect.left;
        const clickY = mouseEvent.clientY - sectionRect.top;

        spawnConfetti(clickX, clickY);

        // Add a subtle click feedback animation to the card
        const targetCard = card as HTMLElement;
        targetCard.classList.add('scale-95');
        setTimeout(() => {
          targetCard.classList.remove('scale-95');
        }, 150);
      });
    });
  }
}

// ==========================================
// 6. PHOTO GALLERY LIGHTBOX SYSTEM
// ==========================================
const lightbox = document.getElementById('lightbox') as HTMLElement | null;
const lightboxImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
const lightboxCaption = document.getElementById('lightbox-caption') as HTMLElement | null;
const lightboxClose = document.getElementById('lightbox-close') as HTMLButtonElement | null;
const galleryItems = document.querySelectorAll('.gallery-item');

if (lightbox && lightboxImg && lightboxCaption && lightboxClose) {
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const el = item as HTMLElement;
      const imgSrc = el.getAttribute('data-image') || '';
      const captionText = el.getAttribute('data-caption') || '';

      lightboxImg.src = imgSrc;
      lightboxCaption.textContent = captionText;

      // Show lightbox with animation
      lightbox.classList.remove('hidden');
      setTimeout(() => {
        lightbox.classList.remove('opacity-0');
        lightboxImg.classList.remove('scale-95');
        lightboxImg.classList.add('scale-100');
      }, 10);
    });
  });

  const closeLightbox = () => {
    lightbox.classList.add('opacity-0');
    lightboxImg.classList.remove('scale-100');
    lightboxImg.classList.add('scale-95');
    
    setTimeout(() => {
      lightbox.classList.add('hidden');
    }, 300);
  };

  lightboxClose.addEventListener('click', closeLightbox);
  
  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });
}

// ==========================================
// 7. BACK TO TOP SMOOTH SCROLL
// ==========================================
const backToTopBtn = document.getElementById('back-to-top') as HTMLButtonElement | null;
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
