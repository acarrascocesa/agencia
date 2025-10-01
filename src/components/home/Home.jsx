import { PiGlobeHemisphereEastFill } from 'react-icons/pi';
import ScrollLink from '../links/ScrollLink';
import { RiTelegram2Fill } from 'react-icons/ri';
import homeImg from '../../assets/home-img.png';
import Booking from './Booking';

import './home.css';

const Home = () => {
  return (
    <section id='inicio' className='home section'>
      <div className='home-container container grid'>
        <div className='home-data'>
          <h3 className='home-subtitle'>
            <PiGlobeHemisphereEastFill />
            Comencemos Tu Viaje
          </h3>
          <h1 className='home-title'>
            Tu Viaje Comienza Aquí - ¡Encuentra, Reserva, Viaja!
          </h1>

          <p className='home-description'>
            Descubre, planifica y reserva viajes inolvidables con nuestras 
            recomendaciones expertas e inspiración de viaje.
          </p>

          <ScrollLink
            to='about'
            name='Acerca de Nosotros'
            className='button button-white'
          >
            <RiTelegram2Fill className='button-icon' />
          </ScrollLink>
        </div>

        <img src={homeImg} alt='' className='home-img' />
      </div>

      <Booking icon={<RiTelegram2Fill />} />
    </section>
  );
};
export default Home;
