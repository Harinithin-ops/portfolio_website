import React, { useState } from 'react';

const Experience = () => {
    const [certHovered, setCertHovered] = useState(false);

    return (
        <section id="experience" className="section-padding">
            <div className="container">
                {/* Section Title */}
                <div className="section-title text-center mb-5" data-aos="fade-up">
                    <h2>Experience</h2>
                    <div className="underline"></div>
                </div>

                <div className="row justify-content-center g-5 align-items-start">

                    {/* ── LEFT: Internship Timeline Card ── */}
                    <div className="col-lg-7" data-aos="fade-right">
                        <div className="exp-card glass-card p-4 p-md-5 h-100">
                            {/* Header */}
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="exp-icon-wrap">
                                    <i className="fa-solid fa-laptop-code fa-lg text-primary-accent"></i>
                                </div>
                                <div>
                                    <span className="exp-badge mb-1">Internship</span>
                                    <h4 className="fw-bold mb-0">Frontend Development</h4>
                                </div>
                            </div>

                            {/* Company & Duration */}
                            <div className="d-flex flex-wrap gap-3 mb-4">
                                <div className="exp-meta-chip">
                                    <i className="fa-solid fa-building me-2 text-primary-accent"></i>
                                    <span>Kyureeus Edtech Company India Pvt. Ltd.</span>
                                </div>
                                <div className="exp-meta-chip">
                                    <i className="fa-solid fa-calendar-days me-2 text-secondary-accent"></i>
                                    <span>Apr 20, 2026 – May 22, 2026</span>
                                </div>
                                <div className="exp-meta-chip">
                                    <i className="fa-solid fa-location-dot me-2 text-primary-accent"></i>
                                    <span>Offline</span>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="exp-divider mb-4"></div>

                            {/* Description */}
                            <p className="text-muted-custom mb-4" style={{ lineHeight: '1.85' }}>
                                Completed a hands-on Frontend Development internship at Kyureeus Edtech, focusing on building user-centered interfaces, designing interactive web components, and improving front-end performance and layout responsiveness.
                            </p>

                            {/* Highlights */}
                            <ul className="exp-highlights list-unstyled mb-0">
                                <li>
                                    <i className="fa-solid fa-circle-check text-primary-accent me-2"></i>
                                    Designed and built responsive user interfaces using HTML, CSS, and modern framework ecosystems
                                </li>
                                <li>
                                    <i className="fa-solid fa-circle-check text-primary-accent me-2"></i>
                                    Crafted reusable front-end components with optimized interactive animations
                                </li>
                                <li>
                                    <i className="fa-solid fa-circle-check text-primary-accent me-2"></i>
                                    Collaborated with senior designers and developer teams to transition mockups into production code
                                </li>
                                <li>
                                    <i className="fa-solid fa-circle-check text-primary-accent me-2"></i>
                                    Optimized asset loading and cross-browser stylesheet compatibility for enhanced load times
                                </li>
                            </ul>

                            {/* Tags */}
                            <div className="d-flex flex-wrap gap-2 mt-4">
                                {['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design', 'Frontend Development'].map(tag => (
                                    <span key={tag} className="badge tech-badge">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT: Certificate Card ── */}
                    <div className="col-lg-5" data-aos="fade-left" data-aos-delay="150">
                        <div className="cert-preview-card glass-card p-4 p-md-5 text-center h-100 d-flex flex-column align-items-center justify-content-center">

                            {/* Glow icon */}
                            <div className="cert-glow-wrap mb-4">
                                <div className="cert-glow-ring">
                                    <i className="fa-solid fa-award fa-3x text-primary-accent"></i>
                                </div>
                            </div>

                            <span className="exp-badge mb-3">Official Certificate</span>
                            <h5 className="fw-bold mb-2">Internship Completion</h5>
                            <p className="text-muted-custom small mb-1">Kyureeus Edtech Company India Pvt. Ltd.</p>
                            <p className="text-secondary-accent small fw-medium mb-4">Certificate ID: KYUINT1031</p>

                            {/* Decorative lines */}
                            <div className="cert-lines mb-4">
                                <div className="cert-line"></div>
                                <div className="cert-line cert-line--short"></div>
                                <div className="cert-line"></div>
                            </div>

                            <p className="text-muted-custom small mb-5" style={{ lineHeight: '1.7' }}>
                                Issued on June 02, 2026, upon successful completion of the Frontend Development internship program.
                            </p>

                            {/* View + Download buttons */}
                            <div className="d-flex gap-3 flex-wrap justify-content-center">
                                <a
                                    href="/certificates/certificate-Hari-Nithin-S-KYUINT1031.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary-custom px-4 py-2 rounded-pill fw-semibold exp-cert-btn"
                                    onMouseEnter={() => setCertHovered(true)}
                                    onMouseLeave={() => setCertHovered(false)}
                                >
                                    <i className="fa-solid fa-eye me-2"></i>
                                    View
                                </a>
                                <a
                                    href="/certificates/certificate-Hari-Nithin-S-KYUINT1031.pdf"
                                    download="Internship_Certificate_Hari_Nithin.pdf"
                                    className="btn btn-outline-custom px-4 py-2 rounded-pill fw-semibold"
                                >
                                    <i className="fa-solid fa-download me-2"></i>
                                    Download
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Experience;
