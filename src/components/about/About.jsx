import aboutImg from '../../assets/about-img.png';
import SectionTitle from '../title/SectionTitle';
import ScrollLink from '../links/ScrollLink';
import { RiTelegram2Fill } from 'react-icons/ri';

import './about.css';

const About = () => {
  return (
    <section id='acerca' className='about section'>
      <div className='about-container container grid'>
        <img src={aboutImg} alt='' className='about-img' />

        <div className='about-content'>
          <SectionTitle
            subtitle='Somos Trawind'
            title='Explorando el Mundo, Un Destino a la Vez Contigo'
            description='Descubre experiencias únicas y aventuras inolvidables mientras exploramos juntos los destinos más fascinantes del mundo.'
          />

          <div className='about-data'>
            <div className='about-item'>
              <p className='about-no'>25+</p>
              <h3 className='about-title'>Años de Experiencia</h3>
            </div>

            <div className='about-item'>
              <p className='about-no'>10K</p>
              <h3 className='about-title'>Viajes Exitosos</h3>
            </div>

            <div className='about-item'>
              <p className='about-no'>12+</p>
              <h3 className='about-title'>Premios Ganados</h3>
            </div>
          </div>

          <ScrollLink to='/' name='Saber Más' className='button'>
            <RiTelegram2Fill className='button-icon' />
          </ScrollLink>
        </div>
      </div>
    </section>
  );
};
export default About;
