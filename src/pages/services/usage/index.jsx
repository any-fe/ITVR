import { NavLink } from "react-router-dom";
import Header from "../../../components/header";
import Footer from "../../../components/Footer";
import sleepImg from '../../../assets/Images/usageImg.webp'

const usage = () => {
    return (
        <>

            <Header />

            <section className="usage">
                <div className="container">
                    <div className="usage-inner text-center mt-5 pt-5 mb-5 pb-5">
                        <h1 className="usage-title text-light fs-1">Kechirasiz!</h1>
                        <p className="usage-text text-light fs-4">Siz xizmatdan foydalana olmaysiz chunki <span className="text-danger">admin uxlab qolgan</span></p>
                        <div className="usage-img col-12">
                            <img className="img-fluid" src={sleepImg} />
                        </div>

                        <NavLink className="text-decoration-none" to="/service">
                            <button id="btn" className="header-button2 text-light fw-bold mt-3">Ortga</button>
                        </NavLink>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default usage;