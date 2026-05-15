import React from 'react';

const Education = () => {
    return (
        <section id="education" className="section-padding bg-secondary-bg">
            <div className="container">
                <div className="section-title text-center mb-5" data-aos="fade-up">
                    <h2>Education</h2>
                    <div className="underline"></div>
                </div>
                
                <div className="timeline position-relative mt-5">
                    <div className="timeline-line"></div>
                    
                    <div className="timeline-item row position-relative mb-5" data-aos="fade-up">
                        <div className="col-md-5 text-md-end timeline-date pe-md-4 pt-2">
                            <h5 className="fw-bold text-primary-accent mb-0">2024 - Present</h5>
                        </div>
                        <div className="col-md-2 d-none d-md-flex justify-content-center">
                            <div className="timeline-dot"></div>
                        </div>
                        <div className="col-md-5 ps-md-4">
                            <div className="glass-card p-4 timeline-content">
                                <h4 className="fw-bold mb-2">B.Sc.  Computer Science With cognitive systems </h4><br />
                                <h6 className="text-secondary-accent mb-3">Sri Krishna Arts and Science College</h6>
                                <p className="text-muted-custom mb-0 small">Focused on programming, web development, and artificial intelligence while gaining practical experience through real-world projects and modern technologies.</p>
                            </div>
                        </div>
                    </div>

                    <div className="timeline-item row position-relative mb-5" data-aos="fade-up">
                        <div className="col-md-5 order-md-3 timeline-date ps-md-4 pt-2">
                            <h5 className="fw-bold text-primary-accent mb-0">2022 - 2024</h5>
                        </div>
                        <div className="col-md-2 order-md-2 d-none d-md-flex justify-content-center">
                            <div className="timeline-dot"></div>
                        </div>
                        <div className="col-md-5 order-md-1 text-md-end pe-md-4">
                            <div className="glass-card p-4 timeline-content">
                                <h4 className="fw-bold mb-2">Higher Secondary </h4>
                                <h6 className="text-secondary-accent mb-3">Jaycee Hr. Sec. School</h6>
                                <p className="text-muted-custom mb-0 small">Completed Higher Secondary Education in the Arts stream with a strong interest in technology, communication, and creative problem-solving..</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
