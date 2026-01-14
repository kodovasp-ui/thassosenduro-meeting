import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const ComingSoon2 = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="coming-soon2-container1">
        <section className="ComingSoon-section">
          <div className="ComingSoon-container">
            <div className="ComingSoon-card">
              <div className="ComingSoon-media">
                <img
                  alt="Sophisticated modern hotel room with warm lighting"
                  src="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=200"
                  className="ComingSoon-image"
                />
                <div className="ComingSoon-overlay"></div>
              </div>
              <div className="ComingSoon-content">
                <div className="ComingSoon-header">
                  <div className="ComingSoon-icon-wrapper">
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
                      className="ComingSoon-icon"
                    >
                      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4m-8-6v6M2 18h20"></path>
                    </svg>
                  </div>
                  <span className="ComingSoon-badge">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('ComingSoonBadge_rQyVlx'),
                      }}
                    ></span>
                  </span>
                </div>
                <h2 className="section-title ComingSoon-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionTitle_jR60JB'),
                    }}
                  ></span>
                </h2>
                <p className="ComingSoon-description section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_Wx0YSR'),
                    }}
                  ></span>
                </p>
                <div className="ComingSoon-status-box">
                  <div className="ComingSoon-status-indicator">
                    <div className="ComingSoon-pulse"></div>
                    <span className="ComingSoon-status-text">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('ComingSoonStatusText_UGIy3i'),
                        }}
                      ></span>
                    </span>
                  </div>
                  <p className="ComingSoon-announcement">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('ComingSoonAnnouncement_yDSbL4'),
                      }}
                    ></span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="coming-soon2-container2">
          <div className="coming-soon2-container3">
            <Script
              html={`<style>
        @keyframes pulse {0% {transform: scale(1);
opacity: 0.8;}
100% {transform: scale(3);
opacity: 0;}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="coming-soon2-container4">
          <div className="coming-soon2-container5">
            <Script
              html={`<script defer data-name="coming-soon-reveal">
(function(){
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

  const card = document.querySelector(".ComingSoon-card")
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
          .coming-soon2-container1 {
            display: contents;
          }
          .coming-soon2-container2 {
            display: none;
          }
          .coming-soon2-container3 {
            display: contents;
          }
          .coming-soon2-container4 {
            display: none;
          }
          .coming-soon2-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default ComingSoon2
