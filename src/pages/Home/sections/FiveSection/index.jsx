import "./index.css";

const Index = () => {
    return (
        <div>
            {/* Main Form Section */}
            <div className="container">
                <section className="join-form mt-5">
                    <div className="container-inner">
                        <h1 className="join-form-title text-center" data-aos="fade-up">ITVR GA QO'SHILISH</h1>
                        <div className="line-tu mt-3 d-none d-md-flex" data-aos="fade-up"></div>
                        <p className="join-form-text text-center mt-2" data-aos="fade-up">O'zingiz haqingizda ma'lumot bering</p>
                        <form>
                            {/* First and Last Name Input */}
                            <div className="row">
                                <div className="col-12 mt-5 col-lg-6 mb-3" data-aos="fade-up">
                                    <input type="text" className="form-inp px-3 w-100" placeholder="Ism" />
                                </div>
                                <div className="col-12 mt-0 mt-lg-5 col-lg-6" data-aos="fade-up">
                                    <input type="text" className="form-inp w-100 px-3" placeholder="Familiya" />
                                </div>
                            </div>
                            {/* Email and Phone Number Input */}
                            <div className="row mt-3">
                                <div className="col-12 col-lg-6 mb-3" data-aos="fade-up">
                                    <input type="email" className="form-inp px-3 w-100" placeholder="Email" />
                                </div>
                                <div className="col-12 col-lg-6" data-aos="fade-up">
                                    <input type="tel" className="form-inp px-3 w-100" placeholder="Telfon Raqam" />
                                </div>
                            </div>
                            {/* Subject Input */}
                            <div className="mt-4" data-aos="fade-up">
                                <input type="text" className="form-subject px-3 w-100" placeholder="Soha" />
                            </div>
                            {/* Tell Us Textarea */}
                            <div className="mt-4" data-aos="fade-up">
                                <textarea className="form-tell px-3 py-3 w-100" rows="3" placeholder="Qo'shimcha ma'lumot..."></textarea>
                            </div>
                            {/* Send Button */}
                            <div className="form-button mt-5 text-center" data-aos="fade-up">
                                <button id="btn" type="button" className="send-btn col-7 col-md-6 col-lg-4">YUBORISH</button>
                            </div>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Index;