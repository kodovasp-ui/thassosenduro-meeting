import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import ComingSoon from '../components/coming-soon'
import Footer from '../components/footer'
import ComingSoon2 from '../components/coming-soon2'

const RoomsAccommodation = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="rooms-accommodation-container1">
        <Head>
          <title>Rooms-Accommodation - Enduro Meeting Thassos</title>
          <meta
            property="og:title"
            content="Rooms-Accommodation - Enduro Meeting Thassos"
          />
          <link
            rel="canonical"
            href="https://thassos-enduro-meeting.teleporthq.app/rooms-accommodation"
          />
        </Head>
        <Navigation locale={props?.locale ?? ''}></Navigation>
        <section className="rooms---accommodation-hero-section">
          <div className="hero-video-wrapper">
            <video
              src="https://videos.pexels.com/video-files/8845768/8845768-hd_1280_720_30fps.mp4"
              loop="true"
              muted="true"
              autoPlay="true"
              playsInline="true"
              className="hero-video-bg"
            ></video>
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content-container">
            <div className="hero-text-box">
              <h1 className="rooms---accommodation-hero-title hero-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('HeroTitle_QHEaoU'),
                  }}
                ></span>
              </h1>
              <p className="hero-subtitle rooms---accommodation-hero-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('HeroSubtitle_vuwVhu'),
                  }}
                ></span>
              </p>
              <div className="rooms-accommodation-thq-hero-cta-group-elm rooms---accommodation-hero-cta-group"></div>
            </div>
            <div className="rooms-accommodation-thq-hero-scroll-cue-elm hero-scroll-cue"></div>
          </div>
        </section>
        <section id="lodging" className="about-lodging">
          <div className="rooms---accommodation-about-container">
            <div className="rooms---accommodation-about-content">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_UVHuRA'),
                  }}
                ></span>
              </h2>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_AQeCzj'),
                  }}
                ></span>
              </p>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_CRy0Hi'),
                  }}
                ></span>
              </p>
            </div>
            <div className="rooms---accommodation-about-visual">
              <div className="visual-card">
                <img
                  alt="Mountain Lodge View"
                  src="/blog_image-1500w.jpg"
                  className="visual-img"
                />
                <div className="rooms-accommodation-thq-visual-overlay-elm visual-overlay"></div>
              </div>
            </div>
          </div>
        </section>
        <section className="types-section">
          <div className="types-container">
            <div className="types-header">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_RxHYEQ'),
                  }}
                ></span>
              </h2>
              <p className="section-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionSubtitle_KV3xv9'),
                  }}
                ></span>
              </p>
            </div>
            <div className="types-grid">
              <div className="type-card">
                <div className="type-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M10 22v-6.57M12 11h.01M12 7h.01M14 15.43V22m1-6a5 5 0 0 0-6 0m7-5h.01M16 7h.01M8 11h.01M8 7h.01"></path>
                      <rect x="4" y="2" rx="2" width="16" height="20"></rect>
                    </g>
                  </svg>
                </div>
                <h3 className="type-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('TypeTitle_nFwp6A'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_zrEVEI'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="type-card">
                <div className="type-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 className="type-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('TypeTitle_iSOMVm'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_1TPTuc'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="type-card">
                <div className="type-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m18 14l-1-3M3 9l6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 1.99 1.81"></path>
                      <path d="M8 17h3a1 1 0 0 0 1-1a6 6 0 0 1 6-6a1 1 0 0 0 1-1v-.75A5 5 0 0 0 17 5"></path>
                      <circle r="3" cx="19" cy="17"></circle>
                      <circle r="3" cx="5" cy="17"></circle>
                    </g>
                  </svg>
                </div>
                <h3 className="type-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('TypeTitle_1iVznQ'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_By7VGC'),
                    }}
                  ></span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="rooms-accommodation-thq-gallery-section-elm gallery-section"></section>
        <ComingSoon locale={props?.locale ?? ''}></ComingSoon>
        <section className="rooms---accommodation-location-section">
          <div className="location-map-side">
            <div className="rooms---accommodation-map-placeholder">
              <div className="rooms---accommodation-map-content">
                <svg
                  width="48"
                  xmlns="http://www.w3.org/2000/svg"
                  height="48"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </g>
                </svg>
                <span className="section-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionTitle_f1ABTc'),
                    }}
                  ></span>
                </span>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_9G-kiN'),
                    }}
                  ></span>
                </p>
              </div>
            </div>
          </div>
          <div className="location-text-side">
            <div className="location-info-box">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_evY5A-'),
                  }}
                ></span>
              </h2>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_DU81iO'),
                  }}
                ></span>
              </p>
              <div className="travel-tips">
                <div className="tip-card">
                  <h4 className="section-subtitle">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionSubtitle_F3kyY-'),
                      }}
                    ></span>
                  </h4>
                  <p className="section-content">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionContent_j-s9RP'),
                      }}
                    ></span>
                  </p>
                </div>
                <div className="tip-card">
                  <h4 className="section-subtitle">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionSubtitle_GLXvk4'),
                      }}
                    ></span>
                  </h4>
                  <p className="section-content">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionContent_nVkNNT'),
                      }}
                    ></span>
                  </p>
                </div>
                <div className="tip-card">
                  <h4 className="section-subtitle">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionSubtitle_UPHvcp'),
                      }}
                    ></span>
                  </h4>
                  <p className="section-content">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('SectionContent_uih1Zb'),
                      }}
                    ></span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          id="registration"
          className="rooms---accommodation-cta-section"
        >
          <div className="rooms-accommodation-thq-cta-wrapper-elm rooms---accommodation-cta-wrapper"></div>
        </section>
        <section className="rooms---accommodation-testimonials-section">
          <div className="testimonials-rail">
            <div className="rooms---accommodation-testimonial-card">
              <div className="quote-icon">
                <span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_9bE7Vd'),
                    }}
                  ></span>
                </span>
              </div>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_dIjnZm'),
                  }}
                ></span>
              </p>
              <div className="rider-info">
                <span className="rider-name">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderName_suv1VS'),
                    }}
                  ></span>
                </span>
                <span className="rider-origin">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderOrigin_2IPCgG'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="rooms---accommodation-testimonial-card">
              <div className="quote-icon">
                <span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_G9AtJW'),
                    }}
                  ></span>
                </span>
              </div>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_9j-Yb0'),
                  }}
                ></span>
              </p>
              <div className="rider-info">
                <span className="rider-name">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderName_w4ARDK'),
                    }}
                  ></span>
                </span>
                <span className="rider-origin">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderOrigin_5kxEPh'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="rooms---accommodation-testimonial-card">
              <div className="quote-icon">
                <span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_v3Dv8F'),
                    }}
                  ></span>
                </span>
              </div>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_Eq1suL'),
                  }}
                ></span>
              </p>
              <div className="rider-info">
                <span className="rider-name">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderName_EF-SpR'),
                    }}
                  ></span>
                </span>
                <span className="rider-origin">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderOrigin_2ieTC4'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="rooms---accommodation-testimonial-card">
              <div className="quote-icon">
                <span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_PqFQCZ'),
                    }}
                  ></span>
                </span>
              </div>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_l1tOmW'),
                  }}
                ></span>
              </p>
              <div className="rider-info">
                <span className="rider-name">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderName_KbfCrf'),
                    }}
                  ></span>
                </span>
                <span className="rider-origin">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RiderOrigin_O27LGE'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
          </div>
        </section>
        <div className="rooms-accommodation-container2">
          <div className="rooms-accommodation-container3">
            <Script
              html={`<style>
        @keyframes scrollAnim {0% {transform: translate(-50%, 0);
opacity: 1;}
100% {transform: translate(-50%, 15px);
opacity: 0;}}
        </style> `}
            ></Script>
          </div>
        </div>
        <div className="rooms-accommodation-container4">
          <div className="rooms-accommodation-container5">
            <Script
              html={`<script defer data-name="accommodation-page-logic">
(function(){
  // Language Selector Logic
  const langButtons = document.querySelectorAll(".lang-btn")
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")
      const lang = btn.getAttribute("data-lang")
      // In a real app, this would trigger a language switch
      console.log(\`Language switched to: \${lang}\`)
    })
  })

  // Testimonial Rail Auto-scroll Hint
  const rail = document.querySelector(".testimonials-rail")
  if (rail) {
    let isDown = false
    let startX
    let scrollLeft

    rail.addEventListener("mousedown", (e) => {
      isDown = true
      startX = e.pageX - rail.offsetLeft
      scrollLeft = rail.scrollLeft
    })
    rail.addEventListener("mouseleave", () => {
      isDown = false
    })
    rail.addEventListener("mouseup", () => {
      isDown = false
    })
    rail.addEventListener("mousemove", (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - rail.offsetLeft
      const walk = (x - startX) * 2
      rail.scrollLeft = scrollLeft - walk
    })
  }

  // Form Submission Logic (UX Enhancement)
  const ctaForm = document.querySelector(".cta-form")
  if (ctaForm) {
    ctaForm.addEventListener("submit", (e) => {
      // Native submission happens, but we can add a visual feedback
      const btn = ctaForm.querySelector("button")
      btn.textContent = "Processing..."
      btn.classList.add("btn-disabled")
    })
  }

  // Intersection Observer for Reveal Animations
  const observerOptions = {
    threshold: 0.1,
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  document.querySelectorAll(".type-card, .pricing-card, .testimonial-card").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "all 0.6s ease-out"
    revealObserver.observe(el)
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
        <Footer locale={props?.locale ?? ''}>
          <ComingSoon2 locale={props?.locale ?? ''}></ComingSoon2>
        </Footer>
      </div>
      <style jsx>
        {`
          .rooms-accommodation-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .rooms-accommodation-thq-hero-cta-group-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .rooms-accommodation-thq-hero-scroll-cue-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .rooms-accommodation-thq-visual-overlay-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .rooms-accommodation-thq-gallery-section-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .rooms-accommodation-thq-cta-wrapper-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .rooms-accommodation-container2 {
            display: none;
          }
          .rooms-accommodation-container3 {
            display: contents;
          }
          .rooms-accommodation-container4 {
            display: none;
          }
          .rooms-accommodation-container5 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default RoomsAccommodation

export async function getStaticProps(context) {
  const messages = (await import('/locales/' + context.locale + '.json'))
    .default
  return {
    props: {
      messages,
      ...context,
    },
  }
}
