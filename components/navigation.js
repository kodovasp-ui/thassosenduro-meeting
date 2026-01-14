import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Navigation = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="navigation-container1">
        <div className="navigation-container2">
          <div className="navigation-container3">
            <Script
              html={`<style>
[data-theme="dark"] .navigation-theme-btn .sun-icon {
  display: block;
}
[data-theme="dark"] .navigation-theme-btn .moon-icon {
  display: none;
}
</style>`}
            ></Script>
          </div>
        </div>
        <nav className="navigation-wrapper">
          <div className="navigation-container">
            <a href="/">
              <div
                aria-label="Enduro Meeting Thassos Home"
                className="navigation-logo-link"
              >
                <span className="navigation-logo-text section-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionTitle_VQQaya'),
                    }}
                  ></span>
                </span>
              </div>
            </a>
            <div className="navigation-links">
              <a href="/">
                <div className="navigation-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_V72XMq'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
              <a href="/about-the-event">
                <div className="navigation-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_Yyv5Wd'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
              <a
                href="/rooms-accommodation"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div className="navigation-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_vxGSRS'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </nav>
        <div id="mobileMenuOverlay" className="navigation-mobile-overlay">
          <div className="navigation-mobile-header">
            <a href="/">
              <div className="navigation-logo-link">
                <span className="navigation-logo-text section-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionTitle_tUqmqe'),
                    }}
                  ></span>
                </span>
              </div>
            </a>
            <button
              id="mobileMenuClose"
              aria-label="Close menu"
              className="navigation-mobile-toggle"
            >
              <svg
                fill="none"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div className="navigation-mobile-content">
            <div className="navigation-mobile-links">
              <a href="/">
                <div className="navigation-mobile-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text__hZ2iB'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
              <a href="/about-the-event">
                <div className="navigation-mobile-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_c0BJ6F'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
              <a href="/gallery-media">
                <div className="navigation-mobile-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_TGNhwA'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
              <a href="/contact-registration">
                <div className="navigation-mobile-link">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_fXDsPM'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
            </div>
            <div className="navigation-mobile-footer">
              <div className="navigation-mobile-lang">
                <span className="navigation-mobile-label">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('NavigationMobileLabel_IU7Uuc'),
                    }}
                  ></span>
                </span>
                <div className="navigation-mobile-lang-grid">
                  <a href="#">
                    <div className="navigation-mobile-lang-btn active">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_XwaHkn'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="navigation-mobile-lang-btn">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_vcjCuG'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="navigation-mobile-lang-btn">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_7EwEl7'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="navigation-mobile-lang-btn">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_AKeC7y'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#">
                    <div className="navigation-mobile-lang-btn">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_cO_BZ4'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="navigation-mobile-theme">
                <span className="navigation-mobile-label">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('NavigationMobileLabel_1_Bbq_'),
                    }}
                  ></span>
                </span>
                <button
                  id="themeToggleMobile"
                  className="btn-lg navigation-mobile-theme-trigger btn-outline btn"
                >
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="sun-icon"
                  >
                    <circle r="4" cx="12" cy="12"></circle>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                  </svg>
                  <span className="theme-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('ThemeText_FFN5EB'),
                      }}
                    ></span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="navigation-container4">
          <div className="navigation-container5">
            <Script
              html={`<style>
        @keyframes fadeInDown {from {opacity: 0;
transform: translateY(-10px);}
to {opacity: 1;
transform: translateY(0);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="navigation-container6">
          <div className="navigation-container7">
            <Script
              html={`<script defer data-name="navigation-controls">
(function(){
  const menuOpenBtn = document.getElementById('mobileMenuOpen');
    const menuCloseBtn = document.getElementById('mobileMenuClose');
    const mobileOverlay = document.getElementById('mobileMenuOverlay');
    const body = document.body;
    function toggleMenu(isOpen) {
      if (isOpen) {
        mobileOverlay.style.display = 'flex';
        body.style.overflow = 'hidden';
        menuOpenBtn.setAttribute('aria-expanded', 'true');
        const links = mobileOverlay.querySelectorAll('.navigation-mobile-link');
        links.forEach((link, index) => {
          link.style.opacity = '0';
          link.style.transform = 'translateY(20px)';
          setTimeout(() => {
            link.style.transition = 'all 0.4s ease-out';
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
          }, 100 + (index * 100));
        });
      } else {
        mobileOverlay.style.display = 'none';
        body.style.overflow = '';
        menuOpenBtn.setAttribute('aria-expanded', 'false');
      }
    }
    menuOpenBtn.addEventListener('click', () => toggleMenu(true));
    menuCloseBtn.addEventListener('click', () => toggleMenu(false));
    const mobileLinks = mobileOverlay.querySelectorAll('.navigation-mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });
      });
    }
    let lastScroll = 0;
    const navWrapper = document.querySelector('.navigation-wrapper');
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        navWrapper.style.boxShadow = 'var(--shadow-level-2)';
        navWrapper.style.padding = '2px 0';
      } else {
        navWrapper.style.boxShadow = 'none';
        navWrapper.style.padding = '0';
      }
      lastScroll = currentScroll;
    });

  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  // Initialize theme from localStorage or system preference
  const storedTheme = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  applyTheme(storedTheme);

  function applyTheme(theme) {
    const suffix = theme === 'dark' ? 'dark' : 'light';

    // Update ALL active color variables to point to the correct theme
    html.style.setProperty('--color-primary', \`var(--color-primary-\${suffix})\`);
    html.style.setProperty('--color-secondary', \`var(--color-secondary-\${suffix})\`);
    html.style.setProperty('--color-accent', \`var(--color-accent-\${suffix})\`);
    html.style.setProperty('--color-neutral', \`var(--color-neutral-\${suffix})\`);
    html.style.setProperty('--color-surface', \`var(--color-surface-\${suffix})\`);
    html.style.setProperty('--color-on-surface', \`var(--color-on-surface-\${suffix})\`);
    html.style.setProperty('--color-on-surface-secondary', \`var(--color-on-surface-secondary-\${suffix})\`);
    html.style.setProperty('--color-on-primary', \`var(--color-on-primary-\${suffix})\`);
    html.style.setProperty('--color-surface-elevated', \`var(--color-surface-elevated-\${suffix})\`);
    html.style.setProperty('--color-on-secondary', \`var(--color-on-secondary-\${suffix})\`);
    html.style.setProperty('--color-on-accent', \`var(--color-on-accent-\${suffix})\`);
    html.style.setProperty('--color-border', \`var(--color-border-\${suffix})\`);
    html.style.setProperty('--color-outline', \`var(--color-outline-\${suffix})\`);
    html.style.setProperty('--color-overlay', \`var(--color-overlay-\${suffix})\`);
    html.style.setProperty('--color-backplate', \`var(--color-backplate-\${suffix})\`);
    html.style.setProperty('--color-scrim', \`var(--color-scrim-\${suffix})\`);

    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .navigation-container1 {
            display: contents;
          }
          .navigation-container2 {
            display: none;
          }
          .navigation-container3 {
            display: contents;
          }
          .navigation-container4 {
            display: none;
          }
          .navigation-container5 {
            display: contents;
          }
          .navigation-container6 {
            display: none;
          }
          .navigation-container7 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Navigation
