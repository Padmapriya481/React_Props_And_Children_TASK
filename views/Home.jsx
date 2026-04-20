import React from 'react';
import "../assets/CSS/Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();

    return (
        <>
            <h1> WELCOME TO SLA</h1>
            <div className='containerCls'>


                <button className='btnCls' onClick={() => navigate("/studentlogin")}>
                    Student Login
                </button>

                <button className='btnCls' onClick={() => navigate("/trainerlogin")
                }>
                    Trainer Login
                </button>

            </div>
        </>

    );
};

export default Home