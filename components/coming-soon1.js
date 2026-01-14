import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const ComingSoon1 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="coming-soon1-container1">
        <div className="coming-soon1-container2">
          <div className="coming-soon1-container3">
            <Script
              html={`<style>
@media (prefers-reduced-motion: reduce) {
.coming-soon-card:hover {
  transform: none;
}
.coming-soon-card-image img {
  transition: none;
}
.coming-soon-dot {
  animation: none;
}
}
</style>`}
            ></Script>
          </div>
        </div>
        <section className="coming-soon-wrapper">
          <div className="coming-soon1-coming-soon-container">
            <div className="coming-soon-content-grid">
              <div className="coming-soon-text-block">
                <span className="coming-soon1-coming-soon-badge">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('ComingSoonBadge_ZiD_HB'),
                    }}
                  ></span>
                </span>
                <h2 className="section-title">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_XhldtH'),
                      }}
                    ></span>
                  </span>
                  <br></br>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_9zr-BB'),
                      }}
                    ></span>
                  </span>
                </h2>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_aZ5kfv'),
                    }}
                  ></span>
                </p>
                <div className="coming-soon1-coming-soon-features">
                  <div className="coming-soon1-coming-soon-feature-item">
                    <div className="coming-soon-icon-box">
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
                        <path d="M10.268 21a2 2 0 0 0 3.464 0M15 8h6m-3-3v6m2.002 3.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332"></path>
                      </svg>
                    </div>
                    <div className="coming-soon-feature-text">
                      <span className="coming-soon-feature-title">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'ComingSoonFeatureTitle_j-ilKt'
                            ),
                          }}
                        ></span>
                      </span>
                      <span className="coming-soon-feature-desc">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'ComingSoonFeatureDesc_eTfSjU'
                            ),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                  <div className="coming-soon1-coming-soon-feature-item">
                    <div className="coming-soon-icon-box">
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
                        <path d="m11 19l-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12m-6-6.236V12m3 3v6m3-3h-6M9 3.236v15"></path>
                      </svg>
                    </div>
                    <div className="coming-soon-feature-text">
                      <span className="coming-soon-feature-title">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'ComingSoonFeatureTitle_-Zgp1V'
                            ),
                          }}
                        ></span>
                      </span>
                      <span className="coming-soon-feature-desc">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'ComingSoonFeatureDesc_JY4XsE'
                            ),
                          }}
                        ></span>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="coming-soon-action-group">
                  <a href="#registration">
                    <div className="btn-lg btn-primary btn">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_VQmeAy'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#contact">
                    <div className="btn-lg btn-outline btn">
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_JJkkWl'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                </div>
              </div>
              <div className="coming-soon-visual-block">
                <div className="coming-soon1-coming-soon-card">
                  <div className="coming-soon-card-image">
                    <img
                      alt="Enduro motorcycle in Thassos forest"
                      src="https://images.pexels.com/photos/7557283/pexels-photo-7557283.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=500"
                      loading="lazy"
                    />
                    <div className="coming-soon-card-overlay">
                      <div className="coming-soon-countdown">
                        <div className="coming-soon-time-unit">
                          <span className="coming-soon-time-val">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw(
                                  'ComingSoonTimeVal_1o2xhW'
                                ),
                              }}
                            ></span>
                          </span>
                          <span className="coming-soon-time-label">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw(
                                  'ComingSoonTimeLabel_WUtgMc'
                                ),
                              }}
                            ></span>
                          </span>
                        </div>
                        <div className="coming-soon-time-unit">
                          <span className="coming-soon-time-val">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw(
                                  'ComingSoonTimeVal_3EEyXJ'
                                ),
                              }}
                            ></span>
                          </span>
                          <span className="coming-soon-time-label">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw(
                                  'ComingSoonTimeLabel_AEN7LS'
                                ),
                              }}
                            ></span>
                          </span>
                        </div>
                        <div className="coming-soon-time-unit">
                          <span className="coming-soon-time-val">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw(
                                  'ComingSoonTimeVal_Oyq4gq'
                                ),
                              }}
                            ></span>
                          </span>
                          <span className="coming-soon-time-label">
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw(
                                  'ComingSoonTimeLabel_j6NGu-'
                                ),
                              }}
                            ></span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="coming-soon-card-footer">
                    <div className="coming-soon-status-indicator">
                      <span className="coming-soon-dot"></span>
                      <span className="coming-soon-status-text">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw(
                              'ComingSoonStatusText_urJu41'
                            ),
                          }}
                        ></span>
                      </span>
                    </div>
                    <p className="coming-soon-card-note">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('ComingSoonCardNote_ihvQMc'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="coming-soon-decorative-element"
                ></div>
              </div>
            </div>
          </div>
        </section>
        <div className="coming-soon1-container4">
          <div className="coming-soon1-container5">
            <Script
              html={`<style>
        @keyframes pulse-dot {0% {opacity: 1;
transform: scale(1);}
50% {opacity: 0.4;
transform: scale(1.2);}
100% {opacity: 1;
transform: scale(1);}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="coming-soon1-container6">
          <div className="coming-soon1-container7">
            <Script
              html={`<script defer data-name="coming-soon-logic">
(function(){
  ;(function () {
    const countdownElements = document.querySelectorAll(".coming-soon-time-val")

    // Set target date for 1 month from now for demo purposes
    const targetDate = new Date()
    targetDate.setMonth(targetDate.getMonth() + 1)

    function updateCountdown() {
      const now = new Date().getTime()
      const distance = targetDate - now

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))

      if (countdownElements.length >= 3) {
        countdownElements[0].textContent = days.toString().padStart(2, "0")
        countdownElements[1].textContent = hours.toString().padStart(2, "0")
        countdownElements[2].textContent = minutes.toString().padStart(2, "0")
      }
    }

    // Initial call
    updateCountdown()

    // Update every minute
    setInterval(updateCountdown, 60000)

    // Subtle scroll reveal logic
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px",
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

    const blocks = document.querySelectorAll(".coming-soon-text-block, .coming-soon-visual-block")
    blocks.forEach((block) => {
      block.style.opacity = "0"
      block.style.transform = "translateY(30px)"
      block.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
      observer.observe(block)
    })
  })()
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .coming-soon1-container1 {
            display: contents;
          }
          .coming-soon1-container2 {
            display: none;
          }
          .coming-soon1-container3 {
            display: contents;
          }
          .coming-soon1-container4 {
            display: none;
          }
          .coming-soon1-container5 {
            display: contents;
          }
          .coming-soon1-container6 {
            display: none;
          }
          .coming-soon1-container7 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default ComingSoon1
