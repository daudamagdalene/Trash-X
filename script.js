
    document.addEventListener('DOMContentLoaded', () => {
      // Scroll reveal
      const elements = document.querySelectorAll('.reveal');
      const revealOnScroll = () => {
        elements.forEach(el => {
          const rect = el.getBoundingClientRect();
          if(rect.top < window.innerHeight - 100) {
            el.classList.add('opacity-100','translate-y-0');
          }
        });
      };
      window.addEventListener('scroll', revealOnScroll);
      revealOnScroll();

      // Desktop dropdown toggle
      document.querySelectorAll('.dropdown-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const menu = btn.nextElementSibling;
          const icon = btn.querySelector('.dropdown-icon');
          document.querySelectorAll('.dropdown-menu').forEach(m => { if(m!==menu)m.classList.add('hidden'); });
          document.querySelectorAll('.dropdown-icon').forEach(i => { if(i!==icon)i.classList.remove('rotate-180'); });
          menu.classList.toggle('hidden');
          icon.classList.toggle('rotate-180');
        });
      });

      // Mobile menu toggle
      const mobileBtn = document.getElementById('mobile-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('-translate-x-full');
      });

      // Mobile accordion
      document.querySelectorAll('.mobile-accordion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const content = btn.nextElementSibling;
          const icon = btn.querySelector('.rotate-icon');
          content.classList.toggle('hidden');
          icon.classList.toggle('rotate-180');
        });
      });
    });
  