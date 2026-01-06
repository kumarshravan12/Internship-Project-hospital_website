document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
});


//  =================Patient Stories section=======================

document.querySelectorAll('.story-card').forEach(card => {
    card.addEventListener('click', () => {
      alert('Video popup can open here');
    });
  });

// ===================DOCTOR SECTION ==================

document.querySelectorAll('.bd-pagination span').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.bd-pagination span')
      .forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});


// ================== ABOUT SECTION ==================

const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running";
        }
      });
    },
    { threshold: 0.3 }
);

document
    .querySelectorAll(".tree-text, .about-right h2, .about-right p, .badge-card")
    .forEach(el => observer.observe(el));

// ================== CONTACT SECTION ==================

const tabs = document.querySelectorAll(".tab");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });


function toggleMenu() {
    const nav = document.getElementById('headerNav');
    nav.classList.toggle('active');
}


document.querySelectorAll('.header-nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
       
        if (targetId === "#") return;
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                document.getElementById('headerNav').classList.remove('active');
            }
        }
    });
});


// ================== DEPARTMENTS SECTION  ME THODA ANIMATION HO ==================
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.dept-card');
    const triggerBottom = window.innerHeight / 5 * 4;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// Initial style for JS animation
document.querySelectorAll('.dept-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = '0.5s ease-out';
});