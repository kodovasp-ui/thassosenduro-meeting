import React from 'react'
import Head from 'next/head'

import Script from 'dangerous-html/react'
import { useTranslations } from 'next-intl'

import Navigation from '../components/navigation'
import Footer from '../components/footer'

const AboutTheEvent = (props) => {
  const translate = useTranslations()
  return (
    <>
      <div className="about-the-event-container1">
        <Head>
          <title>About-the-Event - Enduro Meeting Thassos</title>
          <meta
            property="og:title"
            content="About-the-Event - Enduro Meeting Thassos"
          />
          <link
            rel="canonical"
            href="https://thassos-enduro-meeting.teleporthq.app/about-the-event"
          />
        </Head>
        <Navigation locale={props?.locale ?? ''}></Navigation>
        <section className="hero-section">
          <div className="hero-video-container">
            <video
              src="https://videos.pexels.com/video-files/5803086/5803086-hd_1920_1080_25fps.mp4"
              loop="true"
              muted="true"
              poster="https://images.pexels.com/videos/5803086/pictures/preview-0.jpg"
              autoPlay="true"
              playsInline="true"
              className="hero-video-bg"
            ></video>
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-content-wrapper">
            <div className="hero-text-block">
              <h1 className="hero-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('HeroTitle_tTXcZD'),
                  }}
                ></span>
              </h1>
              <p className="hero-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('HeroSubtitle_vR593z'),
                  }}
                ></span>
              </p>
              <div className="hero-stats-grid">
                <div className="hero-stat-item">
                  <div className="hero-stat-icon">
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
                      <rect
                        x="3"
                        y="4"
                        rx="2"
                        ry="2"
                        width="18"
                        height="18"
                      ></rect>
                      <line x1="16" x2="16" y1="2" y2="6"></line>
                      <line x1="8" x2="8" y1="2" y2="6"></line>
                      <line x1="3" x2="21" y1="10" y2="10"></line>
                    </svg>
                  </div>
                  <span className="hero-stat-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('HeroStatText_xCzKka'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="hero-stat-item">
                  <div className="hero-stat-icon">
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
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle r="3" cx="12" cy="10"></circle>
                    </svg>
                  </div>
                  <span className="hero-stat-text">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('HeroStatText_YW6Nez'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="hero-actions">
                <a href="#about">
                  <div className="btn-outline btn btn-xl">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_KE1kxq'),
                        }}
                      ></span>
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="about-section">
          <div className="about-container">
            <div className="about-content">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_fqqAW2'),
                  }}
                ></span>
              </h2>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_v1gU7G'),
                  }}
                ></span>
              </p>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_KuzCQk'),
                  }}
                ></span>
              </p>
              <div className="about-badges">
                <div className="about-badge">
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
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle r="4" cx="9" cy="7"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_SzB9lU'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="about-badge">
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
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_5_I_DM'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
            </div>
            <div className="about-image-wrapper">
              <img
                alt="Enduro riders sharing a moment of camaraderie in the forest"
                src="/503308604_1295153435951079_1347254211492823735_n-1500w.jpg"
                className="about-image"
              />
            </div>
          </div>
        </section>
        <section className="support-section">
          <div className="support-container">
            <div className="support-header">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_jvLOC1'),
                  }}
                ></span>
              </h2>
              <p className="section-subtitle">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionSubtitle_71Ow9_'),
                  }}
                ></span>
              </p>
            </div>
            <div className="support-grid">
              <div className="support-card">
                <div className="support-icon">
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
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3 className="support-card-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SupportCardTitle_gQYj-O'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_Ae4tWN'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-card">
                <div className="support-icon">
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
                    <path d="M3 14h18l-2 4H5l-2-4z"></path>
                    <path d="M12 2v12"></path>
                    <path d="m16 6-4-4-4 4"></path>
                  </svg>
                </div>
                <h3 className="support-card-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SupportCardTitle_AsLPAx'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_sy_RNR'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-card">
                <div className="support-icon">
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
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                  </svg>
                </div>
                <h3 className="support-card-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SupportCardTitle_2_uXfh'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_lrbvdh'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-card">
                <div className="support-icon">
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
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle r="4" cx="9" cy="7"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="support-card-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SupportCardTitle_nFE1p8'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_IZOThy'),
                    }}
                  ></span>
                </p>
              </div>
              <div className="support-card">
                <div className="support-icon">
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
                    <circle r="10" cx="12" cy="12"></circle>
                    <line x1="12" x2="12" y1="8" y2="12"></line>
                    <line x1="12" x2="12.01" y1="16" y2="16"></line>
                  </svg>
                </div>
                <h3 className="support-card-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SupportCardTitle_Ga-VMP'),
                    }}
                  ></span>
                </h3>
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_e3PWOI'),
                    }}
                  ></span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="routes-section">
          <div className="routes-container">
            <div className="routes-image-wrapper">
              <img
                alt="Dynamic enduro action on a forest trail"
                src="https://images.pexels.com/photos/20733819/pexels-photo-20733819.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="routes-image"
              />
            </div>
            <div className="routes-content">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_dRhXxk'),
                  }}
                ></span>
              </h2>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_eRBkKj'),
                  }}
                ></span>
              </p>
              <div className="route-split">
                <div className="route-info-card">
                  <h3 className="route-info-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('RouteInfoTitle_g8e_sm'),
                      }}
                    ></span>
                  </h3>
                  <ul className="route-list">
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_FJGcir'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_wcMBXI'),
                          }}
                        ></span>
                      </span>
                    </li>
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_xPtgzT'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_RGYg4Y'),
                          }}
                        ></span>
                      </span>
                    </li>
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_UouvLB'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_uWmMDk'),
                          }}
                        ></span>
                      </span>
                    </li>
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_yx9GFK'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_MvbJ3Q'),
                          }}
                        ></span>
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="highlighted route-info-card">
                  <h3 className="route-info-title">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('RouteInfoTitle_KJ92Gn'),
                      }}
                    ></span>
                  </h3>
                  <ul className="route-list">
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_RE719e'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_XOnPFQ'),
                          }}
                        ></span>
                      </span>
                    </li>
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_3EqGIU'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_tjYYbV'),
                          }}
                        ></span>
                      </span>
                    </li>
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_pKyTVT'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_GO1I0U'),
                          }}
                        ></span>
                      </span>
                    </li>
                    <li>
                      <strong>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_quA4Od'),
                          }}
                        ></span>
                      </strong>
                      <span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: translate.raw('text_oKof8Z'),
                          }}
                        ></span>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <p className="section-content">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionContent_FOzr5_'),
                  }}
                ></span>
              </p>
            </div>
          </div>
        </section>
        <section className="testimonials-section">
          <div className="testimonials-overlay"></div>
          <div className="testimonials-container">
            <div className="testimonials-header">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_dRzV9Q'),
                  }}
                ></span>
              </h2>
            </div>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_E5JTLL'),
                    }}
                  ></span>
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorName_J1mv7H'),
                      }}
                    ></span>
                  </span>
                  <span className="author-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorLocation_Qai6kp'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_ZE1Fus'),
                    }}
                  ></span>
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorName_VY48Kt'),
                      }}
                    ></span>
                  </span>
                  <span className="author-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorLocation_ATtgEu'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_EV55-k'),
                    }}
                  ></span>
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorName_W6JKSF'),
                      }}
                    ></span>
                  </span>
                  <span className="author-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorLocation_Jgb-h4'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_dv5soY'),
                    }}
                  ></span>
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorName_hWDoOV'),
                      }}
                    ></span>
                  </span>
                  <span className="author-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorLocation_UCLnLM'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_MysyqH'),
                    }}
                  ></span>
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorName_bLKdKq'),
                      }}
                    ></span>
                  </span>
                  <span className="author-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorLocation_RtUbWZ'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="section-content">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('SectionContent_d__F5H'),
                    }}
                  ></span>
                </p>
                <div className="testimonial-author">
                  <span className="author-name">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorName_5zHMTP'),
                      }}
                    ></span>
                  </span>
                  <span className="author-location">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('AuthorLocation_j9aHPo'),
                      }}
                    ></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="showcase-section">
          <div className="showcase-grid">
            <div className="showcase-item">
              <img
                alt="Enduro action in the mountains"
                src="https://images.pexels.com/photos/33674545/pexels-photo-33674545.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="showcase-img"
              />
              <div className="showcase-caption">
                <span className="caption-tag">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTag_iN9-GQ'),
                    }}
                  ></span>
                </span>
                <h3 className="caption-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTitle_sDAWLQ'),
                    }}
                  ></span>
                </h3>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Riders in the forest"
                src="https://images.pexels.com/photos/31864238/pexels-photo-31864238.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="showcase-img"
              />
              <div className="showcase-caption">
                <span className="caption-tag">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTag_ofdRxp'),
                    }}
                  ></span>
                </span>
                <h3 className="caption-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTitle_opjdiz'),
                    }}
                  ></span>
                </h3>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Technical section crossing"
                src="https://images.pexels.com/photos/12643955/pexels-photo-12643955.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="showcase-img"
              />
              <div className="showcase-caption">
                <span className="caption-tag">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTag_hszaoe'),
                    }}
                  ></span>
                </span>
                <h3 className="caption-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTitle_FyY4Ux'),
                    }}
                  ></span>
                </h3>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Riders preparing"
                src="https://images.pexels.com/photos/5806198/pexels-photo-5806198.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="showcase-img"
              />
              <div className="showcase-caption">
                <span className="caption-tag">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTag_IS8Z1u'),
                    }}
                  ></span>
                </span>
                <h3 className="caption-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTitle_93edNA'),
                    }}
                  ></span>
                </h3>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Scenic village trail"
                src="https://images.pexels.com/photos/15031522/pexels-photo-15031522.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="showcase-img"
              />
              <div className="showcase-caption">
                <span className="caption-tag">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTag_MHRY_3'),
                    }}
                  ></span>
                </span>
                <h3 className="caption-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTitle_VCxs2g'),
                    }}
                  ></span>
                </h3>
              </div>
            </div>
            <div className="showcase-item">
              <img
                alt="Coastal start point"
                src="https://images.pexels.com/photos/33674544/pexels-photo-33674544.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
                className="showcase-img"
              />
              <div className="showcase-caption">
                <span className="caption-tag">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTag_IjxP1d'),
                    }}
                  ></span>
                </span>
                <h3 className="caption-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CaptionTitle_NmcNMB'),
                    }}
                  ></span>
                </h3>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-section">
          <div className="cta-container">
            <div className="cta-content">
              <h2 className="section-title">
                <span
                  dangerouslySetInnerHTML={{
                    __html: translate.raw('SectionTitle_iGbx8K'),
                  }}
                ></span>
              </h2>
              <div className="cta-logistics">
                <div className="logistic-item">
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
                    <circle r="10" cx="12" cy="12"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                  <span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: translate.raw('text_MJD4KN'),
                      }}
                    ></span>
                  </span>
                </div>
                <div className="about-the-event-thq-logistic-item-elm2 logistic-item"></div>
              </div>
            </div>
            <div className="cta-actions-wrapper">
              <div className="cta-card">
                <h3 className="cta-card-title">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: translate.raw('CtaCardTitle_yNmH9P'),
                    }}
                  ></span>
                </h3>
                <a
                  href="/rooms-accommodation"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div className="about-the-event-thq-btn-elm2 btn-lg btn btn-accent">
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: translate.raw('text_hRk0NN'),
                        }}
                      ></span>
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="about-the-event-container2">
          <div className="about-the-event-container3">
            <Script
              html={`<script defer data-name="hero-parallax">
(function(){
  const heroVideo = document.querySelector(".hero-video-bg")
  const heroText = document.querySelector(".hero-text-block")

  window.addEventListener("scroll", () => {
    const scroll = window.pageYOffset
    if (heroVideo) {
      heroVideo.style.transform = \`translateY(\${scroll * 0.4}px)\`
    }
    if (heroText) {
      heroText.style.transform = \`translateY(\${scroll * 0.15}px)\`
      heroText.style.opacity = 1 - scroll / 600
    }
  })

  // Stagger reveal for support cards
  const observerOptions = {
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll(".support-card")
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.style.opacity = "1"
            card.style.transform = "translateY(0)"
          }, index * 100)
        })
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const supportGrid = document.querySelector(".support-grid")
  if (supportGrid) {
    const cards = supportGrid.querySelectorAll(".support-card")
    cards.forEach((card) => {
      card.style.opacity = "0"
      card.style.transform = "translateY(30px)"
      card.style.transition = "all 0.6s ease-out"
    })
    observer.observe(supportGrid)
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
          .about-the-event-container1 {
            width: 100%;
            display: block;
            min-height: 100vh;
          }
          .about-the-event-thq-logistic-item-elm2 {
            border: 2px dashed rgba(120, 120, 120, 0.4);
          }
          .about-the-event-thq-btn-elm2 {
            text-decoration: none;
          }
          .about-the-event-container2 {
            display: none;
          }
          .about-the-event-container3 {
            display: contents;
          }
        `}
      </style>
    </>
  )
}

export default AboutTheEvent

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
