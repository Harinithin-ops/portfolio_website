import React from 'react';
import profileImg from '../assets/pic2.jpg';

const About = () => {
    return (
        <section id="about" className="section-padding">
            <div className="container">
                <div className="section-title text-center mb-5" data-aos="fade-up">
                    <h2>About Me</h2>
                    <div className="underline" />
                </div>
                <div className="row align-items-center mb-5">
                    <div className="col-lg-5 mb-5 mb-lg-0" data-aos="fade-right">
                        <div className="about-img-wrapper mx-auto" style={{ width: '100%', maxWidth: '450px' }}>
                            <div className="about-img-ring d-flex justify-content-center align-items-center" style={{ overflow: 'hidden', position: 'relative', width: '100%', aspectRatio: '1 / 1' }}>
                                {/* Static Profile Avatar */}
                                <div style={{ width: '100%', height: '100%', borderRadius: '50%', border: '4px solid var(--bg-main)', overflow: 'hidden', backgroundColor: 'var(--bg-secondary)' }}>
                                    <img 
                                        src={profileImg} 
                                        alt="Hari Nithin Avatar" 
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 px-lg-5" data-aos="fade-left">
                        <h3 className="fw-bold mb-3">Full Stack Learner</h3>
                        <p className="text-muted-custom mb-4">
                            I am a highly motivated Computer Science student with a strong passion for web development and artificial intelligence. My goal is to build impactful, scalable, and visually appealing digital experiences that solve real-world problems.
                        </p>
                        <p className="text-muted-custom mb-5">
                            With a problem-solving mindset and a constant desire to learn, I actively explore new technologies, participate in hackathons, and build projects that challenge my abilities. I believe in clean code, modern UI/UX design, and continuous improvement.
                        </p>
                        
                        <div className="row g-4">
                            <div className="col-sm-6">
                                <div className="info-card glass-card p-3 d-flex align-items-center gap-3 rounded-4">
                                    <i className="fa-solid fa-graduation-cap text-primary-accent fs-3"></i>
                                    <div>
                                        <h6 className="mb-0 fw-bold">Degree</h6>
                                        <small className="text-muted-custom">B.S. Computer Science with cognitive systems</small>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-6">
                                <div className="info-card glass-card p-3 d-flex align-items-center gap-3 rounded-4">
                                    <i className="fa-solid fa-building-columns text-primary-accent fs-3"></i>
                                    <div>
                                        <h6 className="mb-0 fw-bold">College</h6>
                                        <small className="text-muted-custom">Sri Krishna Arts And Science College</small>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-6">
                                <div className="info-card glass-card p-3 d-flex align-items-center gap-3 rounded-4">
                                    <i className="fa-solid fa-briefcase text-primary-accent fs-3"></i>
                                    <div>
                                        <h6 className="mb-0 fw-bold">Experience</h6>
                                        <small className="text-muted-custom">Fresher / Intern</small>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-6">
                                <div className="info-card glass-card p-3 d-flex align-items-center gap-3 rounded-4">
                                    <i className="fa-solid fa-location-dot text-primary-accent fs-3"></i>
                                    <div>
                                        <h6 className="mb-0 fw-bold">Location</h6>
                                        <small className="text-muted-custom">Coimbatore, Tamil Nadu</small>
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

export default About;
