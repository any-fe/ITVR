import React from 'react';
import Aos from "aos";
import './index.css';
import Img1 from '../../../../assets/Images/first-sec-img.webp';
import Img2 from '../../../../assets/Images/third-sec-pic.webp';
import Img3 from '../../../../assets/Images/pic2-sec-bottom.webp';
import Img4 from '../../../../assets/Images/pic3-sec-bottom.webp';
import Img5 from '../../../../assets/Images/pic4-sec-bottom.webp';

const Index = () => {

    Aos.init()

    return (
        <>
            <div className="first-section">
                <div className="container">
                    <div className="first-section-inner mt-5 pt-5">
                        <div className="first-section-top d-flex justify-content-center align-items-center">
                            <div className="left-side align-items-center justify-content-center col-lg-6 col-12 text-center text-lg-start" data-aos="fade-right">
                                <p className="left-side-intro mb-0">ITVR</p>
                                <p className="left-side-intro2 mb-0">GA XUSH KELIBSIZ</p>
                            </div>
                            <div className="right-side d-flex align-items-center justify-content-center col-lg-6 d-none d-lg-block" data-aos="fade-up">
                                <p className="right-side-text text-white mb-0">
                                    Virtual haqiqat dunyosida yangi imkoniyatlar va tajribalar yaratadigan platforma. Sizni innovatsion texnologiyalar yordamida hayratomuz sarguzashtlarga taklif qilamiz! Yangi olamlarni kashf etishga tayyor bo‘ling va o'zingizni haqiqatan ham boshqacha dunyoda toping! Bu yerda cheksiz imkoniyatlar sizni kutmoqda. Har bir qadamda o'zingizni yangi hissiyotlar bilan to'ldirgan holda, haqiqiy dunyodan ajralib turing.
                                </p>
                            </div>
                        </div>
                        {/* right side bottom */}
                        <div className="first-section-bottom d-flex align-items-center justify-content-center flex-wrap">
                            <div className="left-side-bottom d-flex col-lg-6 col-9" data-aos="fade-up">
                                <img className="first-sec-pic img-fluid" src={Img1} alt="" />
                            </div>
                            <div className="right-side-bottom col-11 col-lg-6 ps-0 ps-lg-3">
                                <div className="col-lg-6 d-none d-lg-block" data-aos="fade-up">
                                    <p className="right-side-intro text-white mb-0">ITVR</p>
                                    <p className="right-side-intro2 mb-0 text-white">HAQIDA</p>
                                </div>
                                <div className="right-side-text">
                                    <p className="right-side-text-bottom mb-0 text-white mt-5 mt-lg-0" data-aos="fade-up">
                                        Virtual haqiqat olamiga qadam qo‘ygan innovatsion platformadir. Bu tizim sizga haqiqiy dunyodan ajralib, hayratomuz sarguzashtlar, yangi tajribalar va interaktiv muhitlarni kashf qilish imkonini beradi. Har bir foydalanuvchi uchun o‘ziga xos, maxsus dizayn qilingan virtual tajribalar yaratish mumkin, bu esa ITVR ni texnologiya dunyosida noyob qiladi. Bu platforma bilan siz nafaqat yangi dunyolarni ko‘rasiz, balki ular bilan bevosita aloqada bo‘lishingiz mumkin. O‘zingizni butunlay boshqa olamda his qilish uchun ITVR sizga kerak bo‘lgan barcha imkoniyatlarni taqdim etadi.
                                    </p>
                                    <div className="d-flex justify-content-center align-items-center d-lg-block mt-5 mt-lg-o" data-aos="fade-up">
                                        <button id='btn' className="right-side-button">KO'PROQ MA'LUMOT</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* second section */}
            <div className="second-section">
                <div className="container">
                    <div className="second-sec-inner">
                        <div className="second-section-top d-flex justify-content-center align-items-center">
                            <div className="second-left-side align-items-center justify-content-center text-center text-lg-start col-lg-6 col-12" data-aos="fade-right">
                                <p className="second-left-side-intro mb-0">NIMA UCHUN</p>
                                <p className="second-left-side-intro2 mb-0">ITVRDAN FOYDALANILDI</p>
                            </div>
                            <div className="second-right-side d-flex align-items-center justify-content-center col-lg-6 d-none d-lg-block" data-aos="fade-up">
                                <p className="second-right-side-text text-white mb-0">
                                    ITVR, virtual haqiqatning yangi imkoniyatlarini taqdim etadi va foydalanuvchilarga real dunyodan ajralib, interaktiv
                                    <br /> tajribalarga
                                    sho‘ng‘ish imkoniyatini beradi. Bu texnologiya o‘yinlar, ta’lim, <br /> ilm-fan va boshqa sohalarda keng qo‘llaniladi , bu  foydalanuvchilarni o‘zgartirishga undaydi
                                </p>
                            </div>
                        </div>
                        {/* second section bottom */}
                        <div className="second-sec-bottom d-flex gap-3 flex-wrap justify-content-xl-start justify-content-center" data-aos="fade-up">
                            <div className="sec-sec-card1">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="picture-fix rounded-circle">
                                        <img className="sec-sec-pic" src={Img2} alt="" />
                                    </div>
                                </div>
                                <div>
                                    <p className="second-sec-text-bottom text-white text-center">SIMULYASIYA</p>
                                    <div className="line"></div>
                                    <p className="second-sec-text-bottom2 text-white mx-4 mt-3">Bu foydalanuvchilarga virtual olamda yangiliklarni sinash, xavfsiz sharoitda <br /> xatolik tuzatish imkonini beradi.
                                    </p>
                                    <button id="btn" className="sec-sec-button-bottom">SINAB KO'RISH</button>
                                </div>
                            </div>
                            <div className="sec-sec-card1">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="picture-fix rounded-circle">
                                        <img className="sec-sec-pic" src={Img3} alt="" />
                                    </div>
                                </div>
                                <div>
                                    <p className="second-sec-text-bottom text-white text-center">TA'LIM</p>
                                    <div className="line"></div>
                                    <p className="second-sec-text-bottom2 text-white mx-4 mt-3">
                                        Bu texnologiya orqali talabalar xavfsiz sharoitda amaliyotlar o‘tkazib, yangi bilimlarni o‘zlashtirishlari mumkin.
                                    </p>
                                    <button id="btn" className="sec-sec-button-bottom">SINAB KO'RISH</button>
                                </div>
                            </div>
                            <div className="sec-sec-card1">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="picture-fix rounded-circle">
                                        <img className="sec-sec-pic" src={Img4} alt="" />
                                    </div>
                                </div>
                                <div>
                                    <p className="second-sec-text-bottom text-white text-center">O'ZIGA E'TIBOR</p>
                                    <div className="line"></div>
                                    <p className="second-sec-text-bottom2 text-white mx-4 mt-3">
                                        VR yordamida o‘ziga e'tibor berish, shaxsiy rivojlanish va stressni kamaytirish uchun innovatsion usullarni taklif etadi
                                    </p>
                                    <button id="btn" className="sec-sec-button-bottom">SINAB KO'RISH</button>
                                </div>
                            </div>
                            <div className="sec-sec-card1">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="picture-fix rounded-circle">
                                        <img className="sec-sec-pic" src={Img5} alt="" />
                                    </div>
                                </div>
                                <div>
                                    <p className="second-sec-text-bottom text-white text-center">TASHQI DUNYO</p>
                                    <div className="line"></div>
                                    <p className="second-sec-text-bottom2 text-white mx-4 mt-3">
                                        Odamlar real dunyodan ajralib, o‘zlarini boshqa joylarda, hatto tasavvur qilgan joylarda ham his qilishlari mumkin
                                    </p>
                                    <button id="btn" className="sec-sec-button-bottom">SINAB KO'RISH</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Index;
