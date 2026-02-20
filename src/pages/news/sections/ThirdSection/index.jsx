import React from 'react';
import Img1 from '../../../../assets/Images/Img1.webp';
import Img2 from '../../../../assets/Images/Images2.webp';
import Img3 from '../../../../assets/Images/Img2.svg';
import Img4 from '../../../../assets/Images/Img3.svg';
import Img5 from '../../../../assets/Images/Img4.svg';
import Img6 from '../../../../assets/Images/Img5.svg';
import Img7 from '../../../../assets/Images/arrow-small-right.webp'
import './index.css'

const Index = () => {
    return (
        <>
            <div>
                <div className="third-section">
                    <div className="container3">
                        <div className="third-section-inner" data-aos="fade-up">
                            <div className="imgAndTexts">
                                <div className="imgtext">
                                    <img
                                        className="mainImage img-fluid text-center"
                                        src={Img1}
                                        alt=""
                                    />
                                    <h1 className="threest-section-main-tex fw-bold text-center fs-1 fs-md-2 fs-sm-3">
                                        TEXNOLOGIYALAR & ITVR
                                    </h1>
                                    <p className="title text-white fw-light text-center fs-3 fs-md-4 fs-sm-5">
                                        ITVR BILAN FOYDALANILADI
                                    </p>
                                </div>
                                <div className="shadow mb-5 position-absolute">
                                    <div className="backround">
                                        <img
                                            className="arrow-png"
                                            src={Img2}
                                            width="40px"
                                            height="30px"
                                            alt=""
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* logos */}
                            <div className="logos d-lg-flex" data-aos="fade-right">
                                <img
                                    className="adrinalin"
                                    src={Img3}
                                    width="174px"
                                    height="174px"
                                    alt=""
                                />
                                <img
                                    className="unity"
                                    src={Img4}
                                    width="263px"
                                    height="263px"
                                    alt=""
                                />
                                <img
                                    className="ocolus"
                                    src={Img5}
                                    width="252px"
                                    height="252px"
                                    alt=""
                                />
                                <img
                                    className="vive"
                                    src={Img6}
                                    width="282px"
                                    height="282px"
                                    alt=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/* therd section end */}

                {/* Fourth Section */}
                <div className="section4">
                    <div className="container4">
                        <div className="left-content" data-aos="fade-right">
                            <div>
                                <h1 className="build">
                                    ITVR <br />
                                    <span className="spantext">QANDAY YARATILDI</span>
                                </h1>
                            </div>
                            <img
                                src={Img7}
                                alt="Arrow"
                                className="arrow-img"
                            />
                            {/* O‘q rasmi */}
                        </div>
                        <div className="text-content">
                            <p data-aos="fade-up">
                                ITVR, virtual haqiqat texnologiyalarining eng so‘nggi yutuqlaridan foydalanib, foydalanuvchilarga yangi va interaktiv tajribalar taqdim etadi. ITVR nafaqat texnologik yangilik, balki foydalanuvchilar uchun yangi dunyo yaratish imkonini beradi. Platforma foydalanuvchilarning ehtiyojlarini inobatga olib, maxsus tizim va interfeyslar bilan ishlab chiqilgan.
                            </p>
                        </div>
                    </div>

                    <div className="circles-wrapper" data-aos="fade-up">
                        <div className="circle-container">
                            <div className="circle">
                                <div className="inner-circle">
                                    <h3 className="circle-number">01</h3>
                                </div>
                            </div>
                            <p className="circle-text">
                                → 3D LOYIHALASH <br /> & DIZAYN
                            </p>
                        </div>

                        <div className="circle-container">
                            <div className="circle">
                                <div className="inner-circle">
                                    <h3 className="circle-number">02</h3>
                                </div>
                            </div>
                            <p className="circle-text">
                                → INTERAKTIV  <br /> DIZAYN
                            </p>
                        </div>

                        <div className="circle-container">
                            <div className="circle">
                                <div className="inner-circle">
                                    <h3 className="circle-number">03</h3>
                                </div>
                            </div>
                            <p className="circle-text">
                                → VR TIZIMI <br /> Bilan Sinov
                            </p>
                        </div>

                        <div className="circle-container">
                            <div className="circle">
                                <div className="inner-circle">
                                    <h3 className="circle-number">04</h3>
                                </div>
                            </div>
                            <p className="circle-text">
                                → ITVR  <br /> ni O'rnatish
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Index;