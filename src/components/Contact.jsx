import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="section-padding">
            
            {/* ── ambient glow ── */}
            <div className="contact-glow contact-glow--left"  aria-hidden="true" />
            <div className="contact-glow contact-glow--right" aria-hidden="true" />

            <div className="container position-relative">
                <div className="section-title text-center mb-5" data-aos="fade-up">
                    <h2>Get In Touch</h2>
                    <div className="underline" />
                </div>

                <div className="glass-card mx-auto p-4 p-md-5" style={{ maxWidth: '1000px' }} data-aos="fade-up" data-aos-delay="100">
                    <div className="row align-items-center">
                        
                        {/* ── LEFT PANEL (Typography) ── */}
                        <div className="col-lg-6 mb-5 mb-lg-0 border-end-lg pe-lg-5 text-center text-lg-start" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
                            <h2 className="display-4 fw-bold mb-4 text-white" style={{ lineHeight: '1.2' }}>
                                Let's build<br />
                                <span className="text-primary-accent">something awesome.</span>
                            </h2>
                            <p className="text-muted-custom fs-5 mb-0" style={{ opacity: '0.9' }}>
                                My inbox is always open. Let's improve your processes and create impactful digital solutions together.
                            </p>
                        </div>

                        {/* ── RIGHT PANEL (Contact Info) ── */}
                        <div className="col-lg-6 ps-lg-5">
                            <div className="d-flex flex-column gap-4 text-center text-lg-start">
                                
                                <div className="contact-info-block">
                                    <h6 className="fw-bold text-muted-custom mb-2" style={{ letterSpacing: '2px', fontSize: '0.85rem' }}>EMAIL</h6>
                                    <a href="mailto:harinithins28@gmail.com" className="text-white text-decoration-none fs-4 fw-semibold contact-link">
                                        harinithins28@gmail.com
                                    </a>
                                </div>

                                <div className="contact-info-block">
                                    <h6 className="fw-bold text-muted-custom mb-2" style={{ letterSpacing: '2px', fontSize: '0.85rem' }}>WHATSAPP</h6>
                                    <a href="https://wa.me/9363148882" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none fs-4 fw-semibold contact-link">
                                        +91 (123) 456-7890
                                    </a>
                                </div>

                                <div className="contact-social-block mt-3">
                                    <h6 className="fw-bold text-muted-custom mb-3" style={{ letterSpacing: '2px', fontSize: '0.85rem' }}>SOCIAL</h6>
                                    <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
                                        <a href="https://github.com/Harinithin-ops" className="social-icon" aria-label="GitHub">
                                            <i className="fa-brands fa-github" />
                                        </a>
                                        <a href="https://www.linkedin.com/in/hari-nithin-s/" className="social-icon" aria-label="LinkedIn">
                                            <i className="fa-brands fa-linkedin-in" />
                                        </a>
                                        
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
