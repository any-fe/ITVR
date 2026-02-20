import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Header from '../../components/header';
import Footer from '../../components/Footer';
import cardImg1 from '../../assets/Images/vropashka.webp'
import cardImg2 from '../../assets/Images/vropashka2.webp'
import cardImg3 from '../../assets/Images/sister3.webp'
import cardImg4 from '../../assets/Images/sister4.webp'
import './index.css';



const Service = () => {


  useEffect(() => {
    document.title = 'IT - VR Xizmatlar'
  }, []);


  return (
    <>
      <Header />

      <section className='service mt-5'>
        <div className="container">
          <div className="service-inner d-md-flex flex-wrap flex-xl-nowrap align-items-center justify-content-center gap-xl-3">

            {/* 1 */}

            <div className="service-card col-xl-3 col-12 col-md-5 me-4 mt-3 mt-xl-0"  data-aos="zoom-in-down">
              <div className="service-card-top">
                <img className='service-card-img img-fluid' src={cardImg1} alt="Card Img" />
              </div>
              <div className="service-card-bottom d-flex flex-wrap justify-content-center p-2">
                <h5 className='text-light text-center fw-bold mt-2'>VR ko‘zoynaklarni ta’mirlash</h5>
                <p className='text-center'>VR ko‘zoynaklarni professional ta’mirlash xizmati. VR ko‘zoynaklaringizda muammo yuzaga keldimi? Endi yangisini xarid qilish shart emas! Uni biz bilan yana hayotga qaytaring!
                </p>
                <NavLink className='text-decoration-none service-btn-nav mb-3' to='/service/usage'>
                  <button id='btn' className='service-btn d-flex align-items-center justify-content-center text-light fw-bold '>Foydalanish</button>
                </NavLink>


              </div>
            </div>

{/* 2 */}

            <div className="service-card col-xl-3 col-12 col-md-5 mt-3 mt-xl-0" data-aos="zoom-out">
              <div className="service-card-top">
                <img className='service-card-img1 img-fluid' src={cardImg2} alt="Card Img" />
              </div>
              <div className="service-card-bottom d-flex flex-wrap justify-content-center p-2">
                <h5 className='text-light text-center fw-bold mt-2'>Sayohat uchun VR ko‘zoynaklar</h5>
                <p className='text-center'>Sayohatni yangi darajaga olib chiqadigan WI-FI orqali ulanadigan VR ko‘zoynaklarimiz sizga haqiqatga yaqin tajribalarni taqdim etadi. VR sayohatlar endi sizning qo'lingizda.
                </p>

                <NavLink className='text-decoration-none service-btn-nav mb-3' to='/service/usage'>
                  <button id='btn' className='service-btn d-flex align-items-center justify-content-center text-light fw-bold '>Foydalanish</button>
                </NavLink>
              </div>
            </div>

{/* 3 */}

            <div className="service-card col-xl-3 col-12 col-md-5 me-4 mt-3 mt-xl-0" data-aos="zoom-out-up">
              <div className="service-card-top">
                <img className='service-card-img1 img-fluid' src={cardImg3} alt="Card Img" />
              </div>
              <div className="service-card-bottom d-flex flex-wrap justify-content-center p-2">
                <h5 className='text-light text-center fw-bold mt-2'>Buyurtma asosida yasash</h5>
                <p className='text-center'>Buyurtma asosida tayyorlangan VR ko‘zoynaklar sizning uslubingizni inobatga olgan holda yaratiladi. 3D skanerlash orqali ideal o‘lcham  olinadi. Rang, dizayn, material – hammasini o‘zingiz tanlaysiz.
                </p>

                <NavLink className='text-decoration-none service-btn-nav mb-3' to='/service/usage'>
                  <button id='btn' className='service-btn d-flex align-items-center justify-content-center text-light fw-bold'>Foydalanish</button>
                </NavLink>
              </div>
            </div>

{/* 4 */}


            <div className="service-card col-xl-3 col-12 col-md-5 mt-3 mt-xl-0" data-aos="zoom-out-down">
              <div className="service-card-top">
                <img className='service-card-img1 img-fluid' src={cardImg4} alt="Card Img" />
              </div>
              <div className="service-card-bottom d-flex flex-wrap justify-content-center p-2">
                <h5 className='text-light text-center fw-bold mt-2'>Korporativ VR treninglar</h5>
                <p className='text-center'>VR orqali taqdim etiladigan korporativ treninglar zamonaviy o‘qitish texnologiyasi hisoblanadi. Xavfsizlik, xizmat ko‘rsatish va texnik o‘rgatish sohalarida individual treninglar yaratamiz.
                </p>

                <NavLink className='text-decoration-none service-btn-nav mb-3' to='/service/usage'>
                  <button id='btn' className='service-btn d-flex align-items-center justify-content-center text-light fw-bold  '>Foydalanish</button>
                </NavLink>


              </div>
            </div>





          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Service;
