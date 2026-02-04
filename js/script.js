
document.addEventListener('DOMContentLoaded', function() {
  const nav = document.querySelector('.nav');
  const navHeight = nav.offsetHeight;
  
  // 1. Sticky navbar sederhana
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      nav.style.position = 'fixed';
      nav.style.top = '0';
      nav.style.left = '0';
      nav.style.right = '0';
      nav.style.zIndex = '1000';
      nav.style.backgroundColor = 'white';
      nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
      
      // Tambahkan padding pada body untuk kompensasi
      document.body.style.paddingTop = navHeight + 'px';
    } else {
      nav.style.position = 'relative';
      nav.style.boxShadow = 'none';
      document.body.style.paddingTop = '0';
    }
  });
  
  // 2. Smooth scroll dengan offset
  document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      
      if (target) {
        const targetPosition = target.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll("section[id], h2[id]");
  const navLinks = document.querySelectorAll(".nav a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove("active"));

          const activeLink = document.querySelector(
            `.nav a[href="#${entry.target.id}"]`
          );

          if (activeLink) {
            activeLink.classList.add("active");
          }
        }
      });
    },
    {
      rootMargin: "-40% 0px -40% 0px"
    }
  );

  targets.forEach(target => observer.observe(target));
});
