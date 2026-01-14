import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const ComingSoon = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="coming-soon-container1">
        <section className="coming-soon-accommodation">
          <div className="coming-soon-container">
            <div className="coming-soon-header">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_vqORCV'),
                  }}
                ></span>
              </h2>
              <p className="section-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionSubtitle_qy6_zP'),
                  }}
                ></span>
              </p>
            </div>
            <div className="coming-soon-card">
              <div className="coming-soon-media">
                <img
                  alt="Elegant mountain view hotel room"
                  src="https://images.pexels.com/photos/28347473/pexels-photo-28347473.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                  className="coming-soon-image"
                />
                <div className="coming-soon-overlay">
                  <div className="coming-soon-badge">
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
                    >
                      <path d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                    </svg>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_hlku7p'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="coming-soon-content">
                <div className="coming-soon-status">
                  <div className="coming-soon-icon-wrapper">
                    <svg
                      fill="none"
                      width="32"
                      xmlns="http://www.w3.org/2000/svg"
                      height="32"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"></path>
                    </svg>
                  </div>
                  <h3 className="coming-soon-heading">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('ComingSoonHeading_YC-RmR'),
                      }}
                    ></span>
                  </h3>
                </div>
                <p className="section-content">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_t7RQuG'),
                      }}
                    ></span>
                  </span>
                  <span className="coming-soon-text3">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_M3WvOn'),
                      }}
                    ></span>
                  </span>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_ko3Meq'),
                      }}
                    ></span>
                  </span>
                </p>
                <div className="coming-soon-features">
                  <div className="coming-soon-feature-item">
                    <svg
                      fill="none"
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                      <path d="M3 10h18M8 2v4m8-4v4"></path>
                    </svg>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_aMSB2N'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <div className="coming-soon-feature-item">
                    <svg
                      fill="none"
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Zm17-4a8 8 0 1 0-16 0m8-12v4m-2-4h4"></path>
                    </svg>
                  </div>
                </div>
                <div className="coming-soon-actions">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_c_JBPh'),
                      }}
                    ></span>
                  </span>
                  <p className="coming-soon-thq-coming-soon-update-text-elm"></p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="coming-soon-container2">
          <div className="coming-soon-container3">
            <Script
              html={`<style>
        @keyframes pulseBadge {0% {transform: scale(1);}
50% {transform: scale(1.05);}
100% {transform: scale(1);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="coming-soon-container4">
          <div className="coming-soon-container5">
            <Script
              html={`<script defer data-name="coming-soon-logic">
(function(){
  const accommodationSection = document.querySelector(".coming-soon-accommodation")
  const card = document.querySelector(".coming-soon-card")

  const observerOptions = {
    threshold: 0.2,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  if (card) {
    card.style.opacity = "0"
    card.style.transform = "translateY(30px)"
    card.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
    observer.observe(card)
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .coming-soon-container1 {
            display: contents;
          }
          .coming-soon-text3 {
            font-weight: 700;
          }
          .coming-soon-thq-coming-soon-update-text-elm {
            color: var(--color-on-surface);
            font-size: var(--font-size-base);
            font-style: italic;
            line-height: var(--line-height-body);
            margin-bottom: var(--spacing-lg);
          }
          .coming-soon-container2 {
            display: none;
          }
          .coming-soon-container3 {
            display: contents;
          }
          .coming-soon-container4 {
            display: none;
          }
          .coming-soon-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default ComingSoon
