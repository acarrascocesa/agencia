import { RiTreasureMapFill, RiCalendarFill } from 'react-icons/ri';

const Booking = ({ icon }) => {
  return (
    <div className='booking container'>
      <form action='' className='booking-form grid'>
        <div className='booking-item'>
          <input
            type='text'
            placeholder='Destino'
            className='booking-input'
          />

          <RiTreasureMapFill className='booking-icon' />
        </div>

        <div className='booking-item'>
          <input
            type='text'
            placeholder='Fecha de Inicio'
            className='booking-input'
          />

          <RiCalendarFill className='booking-icon' />
        </div>

        <span className='booking-to'>Hasta</span>

        <div className='booking-item'>
          <input type='text' placeholder='Fecha de Fin' className='booking-input' />

          <RiCalendarFill className='booking-icon' />
        </div>

        <button className='button booking-button'>Reservar Ahora {icon}</button>
      </form>
    </div>
  );
};
export default Booking;
