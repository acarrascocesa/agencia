import SectionTitle from '../title/SectionTitle';
import { RiArrowLeftDoubleFill, RiArrowRightDoubleFill } from 'react-icons/ri';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { categories } from '../../Data';

import 'swiper/css';
import 'swiper/css/navigation';

import './categories.css';

const Categories = () => {
  return (
    <section className='categories container section'>
      <div className='category-header'>
        <SectionTitle
          title='Categorías'
          description='Explora nuestras diversas categorías de viaje y encuentra la experiencia perfecta que se adapte a tus intereses y preferencias.'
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
            slidesPerView: 4,
            spaceBetween: 20,
          },
        }}
      >
        {categories.map(({ img, title }, index) => {
          return (
            <SwiperSlide className='category-slide' key={index}>
              <img src={img} alt='' className='category-img' />
              <h3 className='category-title'>{title}</h3>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};
export default Categories;
