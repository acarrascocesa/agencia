import SectionTitle from '../title/SectionTitle';
import {
  RiArrowLeftDoubleFill,
  RiArrowRightDoubleFill,
  RiTelegram2Fill,
  RiCalendar2Line,
} from 'react-icons/ri';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { tours } from '../../Data';
import ScrollLink from '../links/ScrollLink';
import Stars from './Stars';

import 'swiper/css';
import 'swiper/css/navigation';

import './tours.css';

const Tours = () => {
  return (
    <section id='tours' className='tours container section'>
      <div className='category-header'>
        <SectionTitle
          subtitle='Tour de Aventuras Épicas'
          title='Selecciona Tu Tour'
          description='Embárcate en aventuras extraordinarias con nuestros tours cuidadosamente diseñados para ofrecerte experiencias únicas e inolvidables.'
        />

        <div className='swiper-btns'>
          <button className='swiper-btn prev-btn'>
            <RiArrowLeftDoubleFill />
          </button>

          <button className='swiper-btn next-btn'>
            <RiArrowRightDoubleFill />
          </button>
        </div>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={12}
        grabCursor={true}
        loop={true}
        navigation={{
          nextEl: '.next-btn',
          prevEl: '.prev-btn',
        }}
        modules={[Navigation]}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
          1208: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
      >
        {tours.map(({ img, title, location, days, price, stars }, index) => {
          return (
            <SwiperSlide className='tour-item' key={index}>
              <img src={img} alt='' className='tour-img' />

              <div className='tour-details'>
                <Stars stars={stars} />

                <h3 className='tour-title'>{title}</h3>
                <p className='tour-location'>{location}</p>

                <hr className='tour-separator' />

                <div className='tour-days'>
                  <RiCalendar2Line className='tour-icon' />
                  {days}
                </div>

                <div className='tour-bottom'>
                  <p>
                    <span className='tour-price'>{price}</span>
                    <span className='tour-person'>/Persona</span>
                  </p>

                  <ScrollLink to='/' name='Más Detalles' className='button'>
                    <RiTelegram2Fill className='button-icon' />
                  </ScrollLink>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};
export default Tours;
