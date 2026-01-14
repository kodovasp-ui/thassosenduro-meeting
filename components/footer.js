import React from 'react'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

const Footer = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="footer-container1">
        <footer className="footer-root">
          <div className="footer-container">
            <div className="footer-grid">
              <div className="footer-column footer-brand-column">
                <h2 className="footer-brand-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('FooterBrandTitle_EeCjsX'),
                    }}
                  ></span>
                </h2>
                <p className="section-content footer-description">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('FooterDescription_DhpOwy'),
                    }}
                  ></span>
                </p>
                <div className="footer-social-links">
                  <a
                    href="https://www.facebook.com/endurosquadthassos"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div
                      aria-label="Facebook"
                      className="footer-thq-footer-social-icon-elm1 footer-social-icon"
                    >
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </div>
                  </a>
                  <a
                    href="https://www.instagram.com/enduro_squad_thassos/"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div
                      aria-label="Instagram"
                      className="footer-thq-footer-social-icon-elm2 footer-social-icon"
                    >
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
                          <rect
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                            width="20"
                            height="20"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                        </g>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
              <div className="footer-column">
                <h3 className="footer-heading section-subtitle">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('FooterHeading_Kd2hbk'),
                    }}
                  ></span>
                </h3>
                <ul className="footer-list">
                  <li className="footer-list-item footer-info-item">
                    <span className="footer-info-label section-content">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoLabel_Ek7F-X'),
                        }}
                      ></span>
                    </span>
                    <span className="section-content footer-info-value">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoValue_Oahmg-'),
                        }}
                      ></span>
                    </span>
                  </li>
                  <li className="footer-list-item footer-info-item">
                    <span className="footer-info-label section-content">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoLabel_f_m8Lp'),
                        }}
                      ></span>
                    </span>
                    <a
                      href="https://maps.app.goo.gl/ZNe5hL6qmq26Xqwr5"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="footer-thq-footer-info-value-elm2 section-content footer-info-value"
                    >
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoValue_9UiKxW'),
                        }}
                      ></span>
                    </a>
                  </li>
                  <li className="footer-list-item footer-info-item">
                    <span className="footer-info-label section-content">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoLabel_VrLTDi'),
                        }}
                      ></span>
                    </span>
                    <span className="section-content footer-info-value">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoValue_52xmkm'),
                        }}
                      ></span>
                    </span>
                  </li>
                  <li className="footer-list-item footer-info-item">
                    <span className="footer-info-label section-content">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoLabel_co9o9q'),
                        }}
                      ></span>
                    </span>
                    <span className="section-content footer-info-value">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('FooterInfoValue_PHVTEO'),
                        }}
                      ></span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className="footer-column">
                <h3 className="footer-heading section-subtitle">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('FooterHeading_7-eeAI'),
                    }}
                  ></span>
                </h3>
                <ul className="footer-contact-list footer-list">
                  <li className="footer-list-item">
                    <div className="footer-contact-row">
                      <svg
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                        height="18"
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
                      <span className="section-content">
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('SectionContent_TfF1yC'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </li>
                  <li className="footer-list-item">
                    <div className="footer-contact-row">
                      <svg
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                        height="18"
                        viewBox="0 0 24 24"
                      >
                        <g
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                          <rect
                            x="2"
                            y="4"
                            rx="2"
                            width="20"
                            height="16"
                          ></rect>
                        </g>
                      </svg>
                      <a href="mailto:info@endurothassos.com?subject=">
                        <div className="footer-link section-content">
                          <span>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_4aHnlg'),
                              }}
                            ></span>
                          </span>
                        </div>
                      </a>
                    </div>
                  </li>
                  <li className="footer-list-item">
                    <div className="footer-contact-row">
                      <svg
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                        height="18"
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
                      <a href="tel:+306948248805">
                        <div className="footer-link section-content">
                          <span>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: translate.raw('text_FmBJav'),
                              }}
                            ></span>
                          </span>
                        </div>
                      </a>
                    </div>
                  </li>
                </ul>
                <div className="footer-thq-footer-lang-selector-elm footer-lang-selector"></div>
              </div>
            </div>
            <div className="footer-bottom">
              <p className="footer-copyright section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('FooterCopyright_fStPaO'),
                  }}
                ></span>
              </p>
              <div className="footer-legal">
                <a href="#">
                  <div className="footer-link section-content">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_kehrPs'),
                        }}
                      ></span>
                    </span>
                  </div>
                </a>
                <a href="#">
                  <div className="footer-link section-content">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_knCctX'),
                        }}
                      ></span>
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </footer>
        <div className="footer-container2">
          <div className="footer-container3">
            <Script
              html={`<script defer data-name="footer-logic">
(function(){
  const langButtons = document.querySelectorAll(".footer-lang-btn")

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"))
      btn.classList.add("active")

      const selectedLang = btn.getAttribute("aria-label")
      // Logic for language switching would go here
      // For this implementation, we just show the interaction
    })
  })
})()
</script>`}
            ></Script>
          </div>
        </div>
      </div>
      <style jsx>
        {`
          .footer-container1 {
            display: contents;
          }
          .footer-thq-footer-social-icon-elm1 {
            text-decoration: none;
          }
          .footer-thq-footer-social-icon-elm2 {
            text-decoration: none;
          }
          .footer-thq-footer-info-value-elm2 {
            text-decoration: none;
          }
          .footer-thq-footer-lang-selector-elm {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .footer-container2 {
            display: none;
          }
          .footer-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Footer
