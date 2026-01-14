import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const AboutSection = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="about-section-container1">
        <section className="about-section-container">
          <div className="about-section-wrapper">
            <div className="about-section-grid">
              <div className="about-section-visual">
                <div className="about-section-image-frame">
                  <img
                    alt="Enduro action photo on rocky trail"
                    src="/dsc8093-500w.jpg"
                    loading="lazy"
                    className="about-section-image"
                  />
                  <div className="about-section-accent-box"></div>
                </div>
              </div>
              <div className="about-section-content">
                <div className="about-section-text-wrapper">
                  <h2 className="section-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionTitle_IXxRpD'),
                      }}
                    ></span>
                  </h2>
                  <p className="section-content">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionContent_bilNaB'),
                      }}
                    ></span>
                  </p>
                  <div className="about-section-contact-card">
                    <span className="about-section-contact-label">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw(
                            'AboutSectionContactLabel_BdnV8A'
                          ),
                        }}
                      ></span>
                    </span>
                    <a href="tel:+302593000000">
                      <div className="about-section-phone-link">
                        <div className="about-section-icon-container">
                          <svg
                            width="24"
                            xmlns="http://www.w3.org/2000/svg"
                            height="24"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </div>
                        <span className="about-section-phone-number">
                          <span
                            dangerouslySetInnerHTML={{
                              __html: translate.raw(
                                'AboutSectionPhoneNumber_NNLolx'
                              ),
                            }}
                          ></span>
                        </span>
                      </div>
                    </a>
                  </div>
                  <div className="about-section-thq-about-section-actions-elm about-section-actions"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="about-section-container2">
          <div className="about-section-container3">
            <Script
              html={`<style>
@media (prefers-reduced-motion: reduce) {
.about-section-image, .about-section-contact-card {
  transition: none;
  transform: none !important;
}
}
</style>`}
            ></Script>
          </div>
        </div>
        <div className="about-section-container4">
          <div className="about-section-container5">
            <Script
              html={`<script defer data-name="about-section-observer">
(function(){
  const aboutSection = document.querySelector(".about-section-container")
  const aboutVisual = document.querySelector(".about-section-visual")
  const aboutContent = document.querySelector(".about-section-content")

  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px",
  }

  const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        aboutVisual.style.opacity = "1"
        aboutVisual.style.transform = "translateX(0)"
        aboutContent.style.opacity = "1"
        aboutContent.style.transform = "translateX(0)"
        aboutObserver.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Initial states for animation
  if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    aboutVisual.style.opacity = "0"
    aboutVisual.style.transform = "translateX(-30px)"
    aboutVisual.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"

    aboutContent.style.opacity = "0"
    aboutContent.style.transform = "translateX(30px)"
    aboutContent.style.transition = "opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s"

    aboutObserver.observe(aboutSection)
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .about-section-container1 {
            display: contents;
          }
          .about-section-thq-about-section-actions-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .about-section-container2 {
            display: none;
          }
          .about-section-container3 {
            display: contents;
          }
          .about-section-container4 {
            display: none;
          }
          .about-section-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default AboutSection
