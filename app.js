(() => {
  const body = document.body;

  const navToggle = document.querySelector('[data-nav-toggle]');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      body.classList.toggle('nav-open', !expanded);
    });

    document.querySelectorAll('.nav a').forEach((link) => {
      link.addEventListener('click', () => {
        body.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-accordion]').forEach((accordion) => {
    const items = Array.from(accordion.querySelectorAll('.accordion-item'));

    const closeItem = (item) => {
      const button = item.querySelector('.accordion-trigger');
      const panel = item.querySelector('.accordion-panel');
      item.classList.remove('is-open');
      button?.setAttribute('aria-expanded', 'false');
      if (panel) {
        panel.style.maxHeight = '0px';
      }
    };

    const openItem = (item) => {
      const button = item.querySelector('.accordion-trigger');
      const panel = item.querySelector('.accordion-panel');
      item.classList.add('is-open');
      button?.setAttribute('aria-expanded', 'true');
      if (panel) {
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    };

    items.forEach((item, index) => {
      const button = item.querySelector('.accordion-trigger');
      if (!button) return;

      if (index === 0) {
        openItem(item);
      } else {
        closeItem(item);
      }

      button.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        items.forEach((candidate) => {
          if (candidate !== item) closeItem(candidate);
        });
        if (isOpen) {
          closeItem(item);
        } else {
          openItem(item);
        }
      });
    });

    window.addEventListener('resize', () => {
      items.forEach((item) => {
        if (!item.classList.contains('is-open')) return;
        const panel = item.querySelector('.accordion-panel');
        if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
      });
    });
  });

  document.querySelectorAll('[data-tabs]').forEach((tabsRoot) => {
    const tabs = Array.from(tabsRoot.querySelectorAll('[data-tab-target]'));
    const panels = Array.from(tabsRoot.querySelectorAll('[role="tabpanel"]'));

    const activate = (targetId) => {
      tabs.forEach((tab) => {
        const active = tab.dataset.tabTarget === targetId;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });

      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.id === targetId);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activate(tab.dataset.tabTarget));
    });

    const defaultTab = tabs.find((tab) => tab.classList.contains('is-active'));
    if (defaultTab) {
      activate(defaultTab.dataset.tabTarget);
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -6% 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
})();
