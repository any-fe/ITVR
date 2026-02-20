import React from 'react';
import { NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import './index.css'
import Header from '../../components/header'
import Footer from '../../components/Footer';
import LogoR from '../../assets/Images/logor.webp'
import LogoI from '../../assets/Images/logoi.webp'
import Logo360 from '../../assets/Images/logo360.webp'
import AboutLogo from '../../assets/Images/vropashka1.webp'

const About = () => {

    useEffect(() => {
        document.title = 'IT - VR Biz Haqimizda'
    }, []);

    return (

        <>

            <Header />

            <section className="about mt-5">
                <div className="container">
                    <div className="about-inner">



                        <div className="about-top d-flex align-items-center justify-content-center flex-wrap">
                            <div className="about-left col-lg-6 col-12 d-flex align-items-center justify-content-center">
                                <img data-aos="zoom-out-up" className='about-logo img-fluid' src={AboutLogo} alt="Logo" />
                            </div>
                            <div className="about-right col-lg-6 col-12 mt-lg-0 mt-5 text-center text-lg-start">
                                <p data-aos="zoom-out" className='fw-bold fs-5 about-text text-white-50'>Virtual reallik – bu inson ongini butunlay yangi olamlar, tajribalar va imkoniyatlar bilan to‘ldiruvchi ilg‘or texnologiyadir.
                                    VR foydalanuvchiga faqat tomosha qilish emas, balki real voqealar ichida ishtirok etish, o‘zaro ta’sirlashish va boshqarish imkoniyatini yaratadi.
                                    U nafaqat o‘yinlar va filmlar kabi ko‘ngilochar sohalarda, balki sog‘liqni saqlash, arxitektura, harbiy tayyorgarlik, sport, ta’lim hamda psixologik terapiya kabi ko‘plab sohalarda muvaffaqiyatli qo‘llanilmoqda.
                                    Masalan, tibbiyot sohasida VR orqali jarrohlik amaliyotlari mashq qilinadi, talabalar esa anatomiyani interaktiv tarzda o‘rganishlari mumkin. Arxitekturada esa loyihalar VR muhitida qurilishdan oldin ko‘rib chiqiladi, bu esa vaqt va resurslarni tejaydi.</p>
                            </div>
                        </div>


{/* Bottom */}

                        <div className="about-bottom d-flex align-items-center justify-content-center flex-wrap flex-xl-nowrap pt-5 mt-5">
                            <div className="about-card-r col-xl-4 col-12  d-flex align-items-center gap-4 flex-wrap flex-lg-nowrap justify-content-center mt-4 mt-xl-0" data-aos="zoom-in">
                                <img className='about-logor' src={LogoR} alt='logo Rocet' />
                                <p className='fw-medium text-light text-center text-xl-start'>VR texnologiyasi bugungi kunda sanoat sohalarda inqilobiy o‘zgarishlar olib kelyapti. Bu texnologiya insonlarga butunlay yangi olamlarni boshdan kechirish imkonini beradi.</p>
                            </div>

                            <div className="about-card-i col-xl-4 col-12 d-flex align-items-center gap-4 ms-lg-4 flex-wrap flex-lg-nowrap justify-content-center mt-4 mt-xl-0" data-aos="zoom-in">
                                <img src={LogoI} alt="Logo Idea" />
                                <p className='fw-medium text-light text-center text-xl-start'>VR echimlari orqali foydalanuvchilar real hayotdagi tajribalarga o‘xshash holatlarni simulyatsiya qilishi, murakkab jarayonlarni xavfsiz muhitda o‘rganishi mumkin.</p>
                            </div>


                            <div className="about-card-360 col-xl-4 col-12 d-flex align-items-center gap-4 flex-wrap flex-lg-nowrap justify-content-center mt-4 mt-xl-0" data-aos="zoom-in">
                                <img src={Logo360} alt="Logo 360" />
                                <p className='fw-medium text-light text-center text-xl-start'>Virtual reallik insonlarning o‘rganish, muloqot, o‘yin o‘ynash, ishlash va yaratish uslublarini tubdan o‘zgartirib, boy, chuqur va realistik tajribalar yaratmoqda.
                                </p>
                            </div>
                        </div>


                    </div>
                </div>
            </section>

            <Footer />

        </>

    );
};

export default About;