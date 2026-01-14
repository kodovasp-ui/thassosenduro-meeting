import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import FerryDiscount from '../components/ferry-discount'
import Footer from '../components/footer'

const Home = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="home-container1">
        <Head>
          <title>Enduro Meeting Thassos</title>
          <meta property="og:title" content="Enduro Meeting Thassos" />
          <link
            rel="canonical"
            href="https://thassos-enduro-meeting.teleporthq.app/"
          />
        </Head>
        <Navigation locale={props?.locale ?? ''}></Navigation>
        <section className="home-hero-section">
          <div className="hero-video-wrapper">
            <video
              src="https://videos.pexels.com/video-files/8845768/8845768-hd_1280_720_30fps.mp4"
              loop="true"
              muted="true"
              poster="https://images.pexels.com/videos/8845768/pictures/preview-0.jpeg"
              autoPlay="true"
              playsInline="true"
              className="hero-video"
            ></video>
            <div className="hero-overlay home-hero-overlay"></div>
          </div>
          <div className="hero-content-outer">
            <div className="hero-nav-layer">
              <div className="home-thq-hero-logo-elm1 hero-logo"></div>
              <div className="home-hero-language-selector">
                <div className="lang-trigger">
                  <svg
                    fill="none"
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 8l6 6m-7 0l6-6l2-3M2 5h12M7 2h1m14 20l-5-10l-5 10m2-4h6"></path>
                  </svg>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_48u7cb'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="lang-dropdown">
                  <a href="#" data-lang="en">
                    <div>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_B2nLtg'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#" data-lang="el">
                    <div>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_Z4aLcn'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#" data-lang="ro">
                    <div>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_vpO9tg'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#" data-lang="bg">
                    <div>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_hyAmII'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                  <a href="#" data-lang="sr">
                    <div>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_y6Kbol'),
                          }}
                        ></span>
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-inner">
              <img
                alt="Enduro Meeting Thassos Logo"
                src="/474747979_1179662104166880_3390909812428045685_n-200h.jpg"
                className="hero-logo"
              />
              <h1 data-i18n="hero-title" className="hero-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('HeroTitle_0cmKw6'),
                  }}
                ></span>
              </h1>
              <p data-i18n="hero-tagline" className="hero-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('HeroSubtitle_5ehVLC'),
                  }}
                ></span>
              </p>
              <div className="hero-meta">
                <div className="hero-meta-item">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                    <path d="M8 2v4m8-4v4M3 10h18"></path>
                  </svg>
                  <span data-i18n="hero-dates">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_3vLWsP'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="hero-meta-item">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                  </svg>
                  <span data-i18n="hero-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_0tWxCF'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="home-hero-actions">
                <a href="#about" data-i18n="cta-explore">
                  <div className="btn-lg btn-outline btn">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_4UbkV1'),
                        }}
                      ></span>
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="home-about-section">
          <div className="home-about-container">
            <div className="about-grid">
              <div className="about-visual">
                <img
                  alt="Enduro action on Thassos"
                  src="https://images.pexels.com/photos/12046981/pexels-photo-12046981.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                  className="home-about-image"
                />
                <div className="home-about-badge">
                  <span className="about-badge-number">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AboutBadgeNumber_6wUO4H'),
                      }}
                    ></span>
                  </span>
                  <span data-i18n="days-event" className="about-badge-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AboutBadgeText_44koCe'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="home-about-content">
                <h2 data-i18n="about-title" className="section-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionTitle_m7S3aA'),
                    }}
                  ></span>
                </h2>
                <p data-i18n="about-text" className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_xCnR_Z'),
                    }}
                  ></span>
                </p>
                <div className="about-facts">
                  <div className="fact-card">
                    <h4 data-i18n="fact-international">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_E5ElZP'),
                        }}
                      ></span>
                    </h4>
                    <p data-i18n="fact-riders">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_1yMlYL'),
                        }}
                      ></span>
                    </p>
                  </div>
                  <div className="fact-card">
                    <h4 data-i18n="fact-safety">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_oZdqjb'),
                        }}
                      ></span>
                    </h4>
                    <p data-i18n="fact-support">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_DmkfeY'),
                        }}
                      ></span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="home-routes-section">
          <div className="home-routes-container">
            <div className="routes-header">
              <h2 data-i18n="routes-title" className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_6s0gcs'),
                  }}
                ></span>
              </h2>
              <p data-i18n="routes-subtitle" className="section-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionSubtitle_-6x5lL'),
                  }}
                ></span>
              </p>
            </div>
            <div className="routes-grid">
              <div className="route-card simple">
                <div className="route-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle r="3" cx="6" cy="19"></circle>
                    <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path>
                    <circle r="3" cx="18" cy="5"></circle>
                  </svg>
                </div>
                <h3 data-i18n="route-simple-name" className="route-name">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RouteName_R8he03'),
                    }}
                  ></span>
                </h3>
                <div className="route-stat">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_GewAck'),
                      }}
                    ></span>
                  </span>
                </div>
                <p data-i18n="route-simple-desc" className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent__Osjqs'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="route-card hard">
                <div className="route-icon">
                  <svg
                    fill="none"
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"></path>
                  </svg>
                </div>
                <h3 data-i18n="route-hard-name" className="route-name">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('RouteName_hkk7BU'),
                    }}
                  ></span>
                </h3>
                <div data-i18n="route-hard-stat" className="route-stat">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_cyjCNM'),
                      }}
                    ></span>
                  </span>
                </div>
                <p data-i18n="route-hard-desc" className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_8FADbC'),
                    }}
                  ></span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="home-support-section">
          <div className="support-container">
            <div className="home-support-grid">
              <div className="support-item">
                <div className="home-support-icon">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5m-4 16V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16m-1 0h13M3 9h11"></path>
                  </svg>
                </div>
                <h4 data-i18n="support-fuel-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_hgrL1z'),
                    }}
                  ></span>
                </h4>
                <p data-i18n="support-fuel-desc">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_9iunUZ'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-item">
                <div className="home-support-icon">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 14h1v4m4-16v4M3 10h18M8 2v4"></path>
                    <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                  </svg>
                </div>
                <h4 data-i18n="support-day1-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_B6R0Ox'),
                    }}
                  ></span>
                </h4>
                <p data-i18n="support-day1-desc">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_JqS2KT'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-item">
                <div className="home-support-icon">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0a32 32 0 0 0 .813-.728"></path>
                    <circle r="3" cx="12" cy="10"></circle>
                    <path d="m16 18l2 2l4-4"></path>
                  </svg>
                </div>
                <h4 data-i18n="support-day2-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_kStxF0'),
                    }}
                  ></span>
                </h4>
                <p data-i18n="support-day2-desc">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_5eJh7U'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-item">
                <div className="home-support-icon">
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewbox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1zm3-12a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2M18 22v-3"></path>
                    <circle r="3" cx="10" cy="10"></circle>
                  </svg>
                </div>
                <h4 data-i18n="support-scenic-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_8yBvao'),
                    }}
                  ></span>
                </h4>
                <p data-i18n="support-scenic-desc">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_kENsYi'),
                    }}
                  ></span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="home-showcase-section">
          <div className="home-showcase-grid">
            <div className="tall showcase-item">
              <img
                alt="Enduro action photo on rocky trail"
                src="https://images.pexels.com/photos/13374899/pexels-photo-13374899.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="home-showcase-img"
              />
              <div className="showcase-overlay">
                <span data-i18n="gallery-1">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_XvJ9Yj'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Wide scenic shot of Thassos mountains and sea"
                src="https://images.pexels.com/photos/9065622/pexels-photo-9065622.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="home-showcase-img"
              />
              <div className="showcase-overlay">
                <span data-i18n="gallery-2">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_6ywc-W'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Forest trail riding"
                src="/503151472_1295153155951107_2061121362082965646_n-1500w.jpg"
                className="home-showcase-img"
              />
              <div className="showcase-overlay">
                <span data-i18n="gallery-3">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_FY1Cwk'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="showcase-item wide">
              <div className="showcase-video-placeholder">
                <video
                  src="https://videos.pexels.com/video-files/5803099/5803099-hd_1920_1080_25fps.mp4"
                  loop="true"
                  muted="true"
                  autoPlay="true"
                  playsInline="true"
                ></video>
                <div className="showcase-overlay">
                  <span data-i18n="gallery-4">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_cX83Ma'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Mountain peak view"
                src="/503308604_1295153435951079_1347254211492823735_n-1500w.jpg"
                className="home-showcase-img"
              />
              <div className="showcase-overlay">
                <span data-i18n="gallery-5">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_TRfJq_'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="River crossing"
                src="/503501146_1295155482617541_2864580657104063885_n-1500w.jpg"
                className="home-showcase-img"
              />
              <div className="showcase-overlay">
                <span data-i18n="gallery-6">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('text_wqFdHH'),
                    }}
                  ></span>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="register" className="home-cta-section">
          <div className="cta-wrapper">
            <div className="cta-content">
              <h2 data-i18n="cta-title" className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_gQFXG7'),
                  }}
                ></span>
              </h2>
              <p data-i18n="cta-reminder" className="section-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionSubtitle_ff_z9O'),
                  }}
                ></span>
              </p>
            </div>
            <div className="cta-actions">
              <a
                href="/rooms-accommodation"
                target="_blank"
                rel="noreferrer noopener"
                data-i18n="cta-button"
              >
                <div className="home-thq-btn-elm2 btn btn-accent btn-xl">
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_QZ_FHk'),
                      }}
                    ></span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>
        <FerryDiscount locale={props?.locale ?? ''}></FerryDiscount>
        <section className="location-section">
          <div className="location-container">
            <div className="location-grid">
              <div className="location-info">
                <h2 data-i18n="location-title" className="section-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionTitle_m63-VV'),
                    }}
                  ></span>
                </h2>
                <p data-i18n="location-desc" className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_IqJoqL'),
                    }}
                  ></span>
                </p>
                <div className="location-details">
                  <div className="detail-row">
                    <strong>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_76WmWX'),
                        }}
                      ></span>
                    </strong>
                    <a
                      href="https://maps.app.goo.gl/ZNe5hL6qmq26Xqwr5"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="home-link8"
                    >
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_n6a1NW'),
                        }}
                      ></span>
                    </a>
                  </div>
                  <div className="detail-row">
                    <strong>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text__rQFiE'),
                        }}
                      ></span>
                    </strong>
                    <span data-i18n="coming-soon" className="badge-coming">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('BadgeComing_k8s1Go'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="location-map-wrapper">
                <div className="map-placeholder">
                  <img
                    alt="Map of Thassos placeholder"
                    src="/503326678_1295153422617747_4452150996263909196_n-1500w.jpg"
                    className="home-map-img"
                  />
                  <div className="home-map-overlay">
                    <svg
                      fill="none"
                      width="48"
                      xmlns="http://www.w3.org/2000/svg"
                      height="48"
                      stroke="currentColor"
                      viewbox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                      <circle r="3" cx="12" cy="10"></circle>
                    </svg>
                    <span data-i18n="map-marker">
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_t9rdPE'),
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="home-container7">
          <div className="home-container8">
            <Script
              html={`<script defer data-name="enduro-logic">
(function(){
  const translations = {
    en: {
      "hero-title": "Enduro Meeting Thassos",
      "hero-tagline": "Experience the ultimate off-road adventure through the emerald forests of Greece.",
      "hero-dates": "4–5 April 2026",
      "hero-location": "Agios Antonios Beach, Thassos",
      "cta-register": "Register Now",
      "cta-explore": "Explore Event",
      "about-title": "The Spirit of Enduro",
      "about-text": "Enduro Meeting Thassos is more than just a ride; it's a friendly international gathering for off-road enthusiasts. This non-race event focuses on the joy of riding, technical skill development, and the breathtaking scenery of Thassos island.",
      "days-event": "Days of Adventure",
      "fact-international": "International",
      "fact-riders": "Riders from across Europe",
      "fact-safety": "Safety First",
      "fact-support": "Professional sweepers & support",
      "routes-title": "Choose Your Path",
      "routes-subtitle": "Two distinct routes designed for different skill levels, sharing the same soul.",
      "route-simple-name": "Simple Route",
      "route-simple-desc": "A scenic flow through forest trails and coastal paths. Perfect for intermediate riders looking for a breathtaking tour of the island without extreme technicality.",
      "route-hard-name": "Hard Route",
      "route-hard-desc": "Includes 9 hard sections and 2 extreme sections. These are optional loops branching from the main route, designed to test the most seasoned riders.",
      "support-fuel-title": "Refuel Point",
      "support-fuel-desc": "Kilometer 45 in Kastro Village. Essential stop for all riders.",
      "support-day1-title": "Day 1 Support",
      "support-day1-desc": "Fuel refuel only. Self-reliance encouraged for minor fixes.",
      "support-day2-title": "Day 2 Support",
      "support-day2-desc": "Full refuel and full technical support team available.",
      "support-scenic-title": "Scenic Passages",
      "support-scenic-desc": "Passing through Maries Village and the high mountain shelter.",
      "cta-title": "Ready for the Dust?",
      "cta-button": "Register for Meeting",
      "cta-note": "Registration includes support, fuel points, and event kit.",
      "location-title": "Base Camp",
      "location-desc": "Our meeting starts and ends at the beautiful Agios Antonios Beach. A perfect mix of sand, sea, and enduro spirit.",
      "coming-soon": "Coming Soon",
    },
    el: {
      "hero-title": "Συνάντηση Enduro Θάσος",
      "hero-tagline": "Ζήστε την απόλυτη off-road περιπέτεια στα σμαραγδένια δάση της Ελλάδας.",
      "hero-dates": "4–5 Απριλίου 2026",
      "cta-register": "Εγγραφή Τώρα",
      "about-title": "Το Πνεύμα του Enduro",
    },
    ro: {
      "hero-title": "Întâlnirea Enduro Thassos",
      "hero-tagline": "Experimentați aventura supremă off-road prin pădurile de smarald ale Greciei.",
      "hero-dates": "4–5 Aprilie 2026",
      "cta-register": "Înregistrează-te",
      "about-title": "Spiritul Enduro",
    },
    bg: {
      "hero-title": "Ендуро Среща Тасос",
      "hero-tagline": "Изживейте върховното офроуд приключение през изумрудените гори на Гърция.",
      "hero-dates": "4–5 април 2026",
      "cta-register": "Регистрирайте се",
      "about-title": "Духът на Ендуро",
    },
    sr: {
      "hero-title": "Enduro Sastanak Tasos",
      "hero-tagline": "Iskusite vrhunsku off-road avanturu kroz smaragdne šume Grčke.",
      "hero-dates": "4–5. april 2026.",
      "cta-register": "Registruj se",
      "about-title": "Duh Endura",
    },
  }

  const langTrigger = document.querySelector(".lang-trigger")
  const langDropdown = document.querySelector(".lang-dropdown")
  const langLinks = document.querySelectorAll(".lang-dropdown a")

  langTrigger.addEventListener("click", () => {
    langDropdown.classList.toggle("active")
  })

  document.addEventListener("click", (e) => {
    if (!langTrigger.contains(e.target)) {
      langDropdown.classList.remove("active")
    }
  })

  langLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const lang = link.getAttribute("data-lang")
      langTrigger.querySelector("span").textContent = lang.toUpperCase()
      updateLanguage(lang)
      langDropdown.classList.remove("active")
    })
  })

  function updateLanguage(lang) {
    const elements = document.querySelectorAll("[data-i18n]")
    elements.forEach((el) => {
      const key = el.getAttribute("data-i18n")
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key]
      } else if (translations["en"][key]) {
        el.textContent = translations["en"][key]
      }
    })
  }
})()
</script>`}
            ></Script>
          </div>
        </div>
        <Footer locale={props?.locale ?? ''}></Footer>
      </div>
      <style jsx>
        {`
          .home-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .home-thq-hero-logo-elm1 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .home-thq-btn-elm2 {
            text-decoration: none;
          }
          .home-link8 {
            text-decoration: none;
          }
          .home-container7 {
            display: none;
          }
          .home-container8 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default Home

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
