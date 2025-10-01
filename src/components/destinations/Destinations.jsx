import SectionTitle from '../title/SectionTitle';
import { destinations } from '../../Data';
import { RiTelegram2Fill } from 'react-icons/ri';
import ScrollLink from '../links/ScrollLink';

import './destinations.css';

const Destinations = () => {
  return (
    <section id='destinos' className='destinations section container'>
      <SectionTitle
        subtitle='Mejores Destinos'
        title='Lugares Legendarios'
        description='Descubre los destinos más espectaculares del mundo, desde playas paradisíacas hasta ciudades históricas llenas de cultura y aventura.'
      />

      <div className='destinations-container'>
        {destinations.map(({ id, img, title, price, rating }) => {
          return (
            <div className='destination-item' key={id}>
              <img src={img} alt='' className='destinations-img' />

              <div className='destination-details'>
                <div className='destination-top'>
                  <span className='destination-price'>{price}</span>
                  <span className='destination-rating'>{rating}</span>
                </div>

                <h3 className='destination-title'>{title}</h3>

                <ScrollLink
                  to='/'
                  name='Detalles'
                  className='button button-white'
                >
                  <RiTelegram2Fill className='button-icon' />
                </ScrollLink>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default Destinations;
