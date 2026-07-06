import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const Hero = () => {
    const typedRef = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedRef.current, {
            strings: ['Frontend Developer', 'Full Stack Learner', 'UI/UX Enthusiast', 'Problem Solver'],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true
        });

        return () => {
            typed.destroy();
        };
    }, []);

    return (
        <section id="home" className="hero d-flex align-items-center min-vh-100">
            <div className="glow-shape shape-1"></div>
            <div className="glow-shape shape-2"></div>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 hero-content" data-aos="fade-right" data-aos-duration="1000">
                        <span className="greeting d-block mb-2 text-primary-accent fw-medium">Hi there, I'm</span>
                        <h1 className="display-3 fw-bold mb-3">Hari Nithin</h1>
                        <h2 className="h4 mb-4 text-muted-custom">
                            <span ref={typedRef} className="typed-text"></span>
                        </h2>
                        <p className="lead mb-5 pe-lg-5 text-muted-custom">
                            Passionate Computer Science student focused on creating modern responsive web applications and AI-powered solutions.
                        </p>
                        <div className="d-flex flex-wrap gap-3 mb-5">
                            <a href="#projects" className="btn btn-primary-custom px-4 py-2 rounded-pill fw-medium">View Projects</a>
                            <a href="/resume/resume_hari-nithin.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline-custom px-4 py-2 rounded-pill fw-medium">View Resume</a>
                        </div>
                        <div className="social-links d-flex gap-3">
                            <a href="https://github.com/Harinithin-ops" className="social-icon" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                            <a href="https://www.linkedin.com/in/hari-nithin-s/" className="social-icon" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#" className="social-icon" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
                        </div>
                    </div>
                    <div className="col-lg-6 mt-5 mt-lg-0" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
                        <div className="hero-image-wrapper position-relative mx-auto">
                            <div className="hero-image-placeholder glass-card d-flex align-items-center justify-content-center">
                                <i className="fa-solid fa-laptop-code fa-6x text-primary-accent"></i>
                            </div>
                        </div>
                    </div>
                </div>  
            </div>
            <div className="scroll-indicator">
                <a href="#about" aria-label="Scroll Down"><i className="fa-solid fa-chevron-down"></i></a>
            </div>
        </section>
    );
};

export default Hero;
