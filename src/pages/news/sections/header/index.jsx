import React, { useEffect } from "react";
import Aos from "aos";
import 'aos/dist/aos.css';
import './header.css';
import logo from '../../../../assets/Images/logo.webp';

const Header = () => {

    useEffect(() => {
        Aos.init();
    }, []);

    return (
        <div className="main d-flex">
            <div className="container">
                <header>
                    <nav className="navbar navbar-expand-xl navbar-dark bg-transparent">
                        <div className="container-fluid">
                            {/* Logo */}
                            <div className="header-inner d-flex align-items-center justify-content-between mt-4 mt-lg-1">

                                <a className="navbar-brand d-flex align-items-center col-6 col-md-3 col-xl-6" href="/">
                                    <img src={logo} alt="Logo" className="me-2 img-fluid" />
                                </a>

                                {/* Toggle Button for mobile */}
                                <button
                                    className="navbar-toggler"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#navbarNavDropdown"
                                    aria-controls="navbarNavDropdown"
                                    aria-expanded="false"
                                    aria-label="Toggle navigation"
                                >
                                    <span className="navbar-toggler-icon"></span>
                                </button>

                            </div>

                            {/* Collapsible part */}
                            <div className="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul className="navbar-nav gap-3 text-center">
                                    <li className="nav-item">
                                        <a id="nav" className="nav-link fw-bold" href="#">BIZ HAQIMIZDA</a>
                                    </li>
                                    <li className="nav-item">
                                        <a id="nav" className="nav-link fw-bold" href="#">XIZMATLAR</a>
                                    </li>
                                    <li className="nav-item">
                                        <a id="nav" className="nav-link fw-bold" href="/YANGILIKLAR">YANGILIKLAR</a>
                                    </li>
                                    <li className="nav-item">
                                        <a id="nav" className="nav-link fw-bold" href="#">REKLAMA</a>
                                    </li>
                                </ul>

                                {/* Action buttons */}
                                <div className="d-flex d-xl-none flex-column flex-xl-row gap-2 ms-xl-4 mt-3 mt-xl-0">
                                    <button className="header-button1 me-3 fw-bold text-light">BOG'LANISH</button>
                                    <button className="header-button2 fw-bold text-light">KIRISH</button>
                                </div>
                            </div>

                            <div>
                                <div className="d-none d-xl-flex flex-column flex-xl-row gap-2 ms-xl-4 mt-3 mt-xl-0">
                                    <button id="btn" className="header-button1 me-3 fw-bold text-light">BOG'LANISH</button>
                                    <button id="btn" className="header-button2 fw-bold text-light">KIRISH</button>
                                </div>
                            </div>

                        </div>
                    </nav>
                </header>
            </div>
        </div>
    );
};

export default Header;
