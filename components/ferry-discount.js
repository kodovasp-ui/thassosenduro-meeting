import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const FerryDiscount = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="ferry-discount-container1">
        <section className="ferry-discount-section">
          <div className="ferry-discount-container">
            <div className="ferry-discount-card">
              <div className="ferry-discount-visual">
                <img
                  alt="Ferry crossing to Thassos"
                  src="/anassa-m-ferry-1-1500w.jpg"
                  loading="lazy"
                  className="ferry-discount-image"
                />
                <div className="ferry-discount-overlay"></div>
                <div className="ferry-discount-badge">
                  <span className="ferry-discount-badge-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('FerryDiscountBadgeText_JTjyFs'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="ferry-discount-content">
                <div className="ferry-discount-header">
                  <div className="ferry-discount-icon-wrapper">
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
                      <path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Zm7 0h.01M15 9l-6 6m6 0h.01"></path>
                    </svg>
                  </div>
                  <h2 className="section-title ferry-discount-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionTitle_yr1GVO'),
                      }}
                    ></span>
                  </h2>
                </div>
                <p className="ferry-discount-description section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_y-waKr'),
                    }}
                  ></span>
                </p>
                <div className="ferry-discount-features">
                  <div className="ferry-discount-feature-item">
                    <div className="ferry-discount-feature-icon">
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
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M8 2v4m8-4v4"></path>
                          <rect
                            x="3"
                            y="4"
                            rx="2"
                            width="18"
                            height="18"
                          ></rect>
                          <path d="M3 10h18"></path>
                        </g>
                      </svg>
                    </div>
                    <div className="ferry-discount-feature-text">
                      <span className="ferry-discount-feature-label">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'FerryDiscountFeatureLabel_--tewE'
                            ),
                          }}
                        ></span>
                      </span>
                      <span className="ferry-discount-feature-value">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'FerryDiscountFeatureValue_NUhKyJ'
                            ),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                  <div className="ferry-discount-feature-item">
                    <div className="ferry-discount-feature-icon">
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
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 10.189V14m0-12v3m7 8V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
                          <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"></path>
                          <path d="M2 21c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"></path>
                        </g>
                      </svg>
                    </div>
                    <div className="ferry-discount-feature-text">
                      <span className="ferry-discount-feature-label">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'FerryDiscountFeatureLabel_yi1q6w'
                            ),
                          }}
                        ></span>
                      </span>
                      <span className="ferry-discount-feature-value">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'FerryDiscountFeatureValue_86e1zF'
                            ),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ferry-discount-info-box">
                  <p className="section-content">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionContent_1YOdwQ'),
                      }}
                    ></span>
                  </p>
                </div>
                <div className="ferry-discount-thq-ferry-discount-actions-elm ferry-discount-actions"></div>
              </div>
            </div>
          </div>
        </section>
        <div className="ferry-discount-container2">
          <div className="ferry-discount-container3">
            <Script
              html={`<style>
@media (prefers-reduced-motion: reduce) {
.ferry-discount-card, .ferry-discount-image {
  transition: none !important;
  transform: none !important;
  scale: 1 !important;
}
}
</style>`}
            ></Script>
          </div>
        </div>
        <div className="ferry-discount-container4">
          <div className="ferry-discount-container5">
            <Script
              html={`<script defer data-name="ferry-discount-reveal">
(function(){
  const ferrySection = document.querySelector(".ferry-discount-section")
  const ferryCard = document.querySelector(".ferry-discount-card")

  if (ferrySection && ferryCard) {
    const observerOptions = {
      threshold: 0.2,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    ferryCard.style.opacity = "0"
    ferryCard.style.transform = "translateY(30px)"
    ferryCard.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"

    observer.observe(ferryCard)
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .ferry-discount-container1 {
            display: contents;
          }
          .ferry-discount-thq-ferry-discount-actions-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .ferry-discount-container2 {
            display: none;
          }
          .ferry-discount-container3 {
            display: contents;
          }
          .ferry-discount-container4 {
            display: none;
          }
          .ferry-discount-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default FerryDiscount
