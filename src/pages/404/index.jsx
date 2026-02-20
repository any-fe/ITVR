import React from 'react';
import { NavLink } from 'react-router-dom';
import './index.css';

const NotFound = () => {



    return (

        <>

            <div className="not-found-page">
                <h1 className="not-found-title">404</h1>

                <div className="cloak__wrapper">
                    <div className="cloak__container">
                        <div className="cloak"></div>
                    </div>
                </div>

                <div className="info">
                    <h2>Sahifa Topilmadi !</h2>
                    <p className='p404'>
                        Kechirasiz, siz izlagan sahifa topilmadi.Ehtimol, u o‘chirib yuborilgan yoki manzili o‘zgargan.
                    </p>
                    <NavLink className='a404' to='/'>
                        Asosiy Sahia
                    </NavLink>
                </div>
            </div>

        </>
    );
};

export default NotFound;
