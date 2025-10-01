import Logo from '../../assets/footer-logo.png';
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { links } from '../../Data';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import ScrollLink from '../links/ScrollLink';
import { footerGallery } from '../../Data';
import { Link } from 'react-scroll';
import { animateScroll } from 'react-scroll';

import './footer.css';

const Footer = () => {
  const scrollTop = () => {
    animateScroll.scrollToTop();
  };

  return (
    <footer className='footer'>
      <div className='footer-container container grid'>
        <div>
          <Link to='/' className='footer-logo' onClick={scrollTop}>
            <img src={Logo} alt='' className='footer-logo-img' />
          </Link>

          <p className='footer-description'>
            Descubre el mundo con nosotros. Ofrecemos experiencias de viaje 
            únicas y memorables que te conectarán con culturas fascinantes 
            y destinos extraordinarios.
          </p>

          <div className='footer-socials'>
            <a
              href='https://www.facebook.com/'
              target='_blank'
              className='footer-social-link'
            >
              <FaFacebookF />
            </a>

            <a
              href='https://www.instagram.com/'
              target='_blank'
              className='footer-social-link'
            >
              <FaInstagram />
            </a>

            <a
              href='https://x.com/'
              target='_blank'
              className='footer-social-link'
            >
              <FaXTwitter />
            </a>
          </div>
        </div>

        <div>
          <h3 className='footer-title'>Enlaces Rápidos</h3>

          <ul className='footer-links grid'>
            {links.map((link, index) => {
              return (
                <li className='footer-item' key={index}>
                  <ScrollLink to={link} name={link} className='footer-link' />
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className='footer-title'>Contacto</h3>

          <div className='footer-contact grid'>
            <div className='footer-item'>
              <FaMapMarkerAlt className='footer-icon' />
              <p className='footer-info'>
                2055 Niagara Falls Blvd, Amherst NY 14228
              </p>
            </div>

            <div className='footer-item'>
              <FaPhoneAlt className='footer-icon' />
              <p className='footer-info'>+099 9288 925972</p>
            </div>

            <div className='footer-item'>
              <FaEnvelope className='footer-icon' />
              <p className='footer-info'>info@example.com</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className='footer-title'>Galería</h3>

          <div className='footer-gallery grid'>
            {footerGallery.map((footerGallery, index) => {
              return (
                <img
                  src={footerGallery}
                  alt=''
                  className='footer-img'
                  key={index}
                />
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
