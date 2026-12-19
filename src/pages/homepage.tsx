import { useState, useEffect, type CSSProperties } from 'react';
import { Helmet } from 'react-helmet-async';

import { faMailBulk, faFilePdf } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

import Logo from '../components/common/logo';
import Footer from '../components/common/footer';
import NavBar from '../components/common/navBar';
import Works from '../components/homepage/works';
import Education from '../components/homepage/education';
import Publications from '../components/homepage/publications';

import INFO from '../data/user';
import { usePortfolioContent } from '../components/common/portfolio-content-provider';
import SEO from '../data/seo';

import './styles/homepage.css';

const Homepage = () => {
  const content = usePortfolioContent();
  const [stayLogo, setStayLogo] = useState(false);
  const [logoSize, setLogoSize] = useState(80);
  const [oldLogoSize, setOldLogoSize] = useState(80);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scroll = Math.round(window.pageYOffset);

      const newLogoSize = 80 - (scroll * 4) / 10;

      if (newLogoSize < oldLogoSize) {
        if (newLogoSize > 40) {
          setLogoSize(newLogoSize);
          setOldLogoSize(newLogoSize);
          setStayLogo(false);
        } else {
          setStayLogo(true);
        }
      } else {
        setLogoSize(newLogoSize);
        setStayLogo(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [logoSize, oldLogoSize]);

  const currentSEO = SEO.find((item) => item.page === 'home');

  const logoStyle: CSSProperties = {
    display: 'flex',
    position: stayLogo ? 'fixed' : 'relative',
    top: stayLogo ? '3vh' : 'auto',
    zIndex: 999,
    border: stayLogo ? '1px solid var(--logo-outline)' : 'none',
    borderRadius: stayLogo ? '50%' : 'none',
    boxShadow: stayLogo ? '0px 4px 10px var(--shadow-color)' : 'none',
  };

  return (
    <>
      <Helmet>
        <title>{INFO.main.title}</title>
        <meta name="description" content={currentSEO?.description} />
        <meta name="keywords" content={currentSEO?.keywords.join(', ')} />
      </Helmet>

      <div className="page-content">
        <NavBar active="home" />
        <div className="content-wrapper">
          <div className="homepage-logo-container">
            <div style={logoStyle}>
              <Logo width={logoSize} link={false} />
            </div>
          </div>

          <div className="homepage-socials">
            <a href={INFO.socials.linkedin} target="_blank" rel="noreferrer">
              <FontAwesomeIcon
                icon={faLinkedin}
                className="homepage-social-icon"
              />
            </a>
            <a href={INFO.socials.github} target="_blank" rel="noreferrer">
              <FontAwesomeIcon
                icon={faGithub}
                className="homepage-social-icon"
              />
            </a>
            <a
              href={`mailto:${INFO.main.email}`}
              target="_blank"
              rel="noreferrer"
            >
              <FontAwesomeIcon
                icon={faMailBulk}
                className="homepage-social-icon"
              />
            </a>
            {content.status === 'ready' ? (
              <a
                href={content.cv}
                target="_blank"
                rel="noreferrer"
                className="homepage-cv-button"
              >
                <FontAwesomeIcon icon={faFilePdf} /> View my CV
              </a>
            ) : (
              <span role="status">
                {content.status === 'loading'
                  ? 'Loading CV…'
                  : 'CV unavailable'}
              </span>
            )}
          </div>

          <div className="homepage-container">
            <div className="homepage-first-area">
              <div className="title homepage-title">{INFO.homepage.title}</div>
            </div>

            <div className="homepage-after-title">
              <div className="homepage-works">
                <Works />
              </div>
            </div>

            <div className="homepage-after-title">
              <div className="homepage-education">
                <Education />
              </div>
            </div>

            <div className="homepage-after-title">
              <div className="homepage-publications">
                <Publications />
              </div>
            </div>

            <div className="page-footer">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
