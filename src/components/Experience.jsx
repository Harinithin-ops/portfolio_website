import React, { useState } from 'react';

const experiencesData = [
    {
        id: 1,
        type: 'Internship',
        title: 'Frontend Development',
        company: 'Kyureeus Edtech Company India Pvt. Ltd.',
        duration: 'Apr 20, 2026 – May 22, 2026',
        mode: 'Offline',
        description: 'Completed a hands-on Frontend Development internship at Kyureeus Edtech, focusing on building user-centered interfaces, designing interactive web components, and improving front-end performance and layout responsiveness.',
        highlights: [
            'Designed and built responsive user interfaces using HTML, CSS, and modern framework ecosystems',
            'Crafted reusable front-end components with optimized interactive animations',
            'Collaborated with senior designers and developer teams to transition mockups into production code',
            'Optimized asset loading and cross-browser stylesheet compatibility for enhanced load times'
        ],
        tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design', 'Frontend Development'],
        certTitle: 'Internship Completion',
        certId: 'KYUINT1031',
        certIssueDate: 'June 02, 2026',
        certLink: '/certificates/certificate-Hari-Nithin-S-KYUINT1031.pdf',
        certFileName: 'Internship_Certificate_Hari_Nithin.pdf'
    },
    {
        id: 2,
        type: 'Internship',
        title: 'Frontend Web Development',
        company: 'CODTECH IT SOLUTIONS PVT.LTD',
        duration: 'Dec 20, 2024 – Jan 20, 2025',
        mode: 'Online',
        description: 'Successfully completed the Internship Program at CODTECH IT SOLUTIONS in Frontend Web Development with unwavering dedication.',
        highlights: [
            'Developed and maintained responsive web applications',
            'Worked on UI/UX improvements and implemented new features',
            'Gained hands-on experience in modern frontend web technologies'
        ],
        tags: ['HTML', 'CSS', 'JavaScript', 'Frontend Development', 'Web Development'],
        certTitle: 'Internship Experience',
        certId: 'CT08FED',
        certIssueDate: 'January 20, 2025',
        certLink: '/certificates/CODTECH IT SOLUTIONS.pdf',
        certFileName: 'CODTECH IT SOLUTIONS.pdf'
    }
];

const Experience = () => {
    const [certHovered, setCertHovered] = useState(null);

    return (
        <section id="experience" className="section-padding">
            <div className="container">
                {/* Section Title */}
                <div className="section-title text-center mb-5" data-aos="fade-up">
                    <h2>Experience</h2>
                    <div className="underline"></div>
                </div>

                <div className="d-flex flex-column gap-5">
                    {experiencesData.map((exp, index) => {
                        const isEven = index % 2 === 0;
                        return (
                        <div key={exp.id} className="row justify-content-center g-5 align-items-start mb-5">
                            {/* ── Internship Timeline Card ── */}
                            <div className={`col-lg-7 ${isEven ? 'order-lg-1' : 'order-lg-2'}`} data-aos={isEven ? "fade-right" : "fade-left"} data-aos-delay={index * 100}>
                                <div className="exp-card glass-card p-4 p-md-5 h-100">
                                    {/* Header */}
                                    <div className="d-flex align-items-center gap-3 mb-4">
                                        <div className="exp-icon-wrap">
                                            <i className="fa-solid fa-laptop-code fa-lg text-primary-accent"></i>
                                        </div>
                                        <div>
                                            <span className="exp-badge mb-1">{exp.type}</span>
                                            <h4 className="fw-bold mb-0">{exp.title}</h4>
                                        </div>
                                    </div>

                                    {/* Company & Duration */}
                                    <div className="d-flex flex-wrap gap-3 mb-4">
                                        <div className="exp-meta-chip">
                                            <i className="fa-solid fa-building me-2 text-primary-accent"></i>
                                            <span>{exp.company}</span>
                                        </div>
                                        <div className="exp-meta-chip">
                                            <i className="fa-solid fa-calendar-days me-2 text-secondary-accent"></i>
                                            <span>{exp.duration}</span>
                                        </div>
                                        <div className="exp-meta-chip">
                                            <i className="fa-solid fa-location-dot me-2 text-primary-accent"></i>
                                            <span>{exp.mode}</span>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="exp-divider mb-4"></div>

                                    {/* Description */}
                                    <p className="text-muted-custom mb-4" style={{ lineHeight: '1.85' }}>
                                        {exp.description}
                                    </p>

                                    {/* Highlights */}
                                    <ul className="exp-highlights list-unstyled mb-0">
                                        {exp.highlights.map((item, i) => (
                                            <li key={i}>
                                                <i className="fa-solid fa-circle-check text-primary-accent me-2"></i>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Tags */}
                                    <div className="d-flex flex-wrap gap-2 mt-4">
                                        {exp.tags.map(tag => (
                                            <span key={tag} className="badge tech-badge">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ── Certificate Card ── */}
                            <div className={`col-lg-5 ${isEven ? 'order-lg-2' : 'order-lg-1'}`} data-aos={isEven ? "fade-left" : "fade-right"} data-aos-delay={index * 100 + 150}>
                                <div className="cert-preview-card glass-card p-4 p-md-5 text-center h-100 d-flex flex-column align-items-center justify-content-center">

                                    {/* Glow icon */}
                                    <div className="cert-glow-wrap mb-4">
                                        <div className="cert-glow-ring">
                                            <i className="fa-solid fa-award fa-3x text-primary-accent"></i>
                                        </div>
                                    </div>

                                    <span className="exp-badge mb-3">Official Certificate</span>
                                    <h5 className="fw-bold mb-2">{exp.certTitle}</h5>
                                    <p className="text-muted-custom small mb-1">{exp.company}</p>
                                    <p className="text-secondary-accent small fw-medium mb-4">Certificate ID: {exp.certId}</p>

                                    {/* Decorative lines */}
                                    <div className="cert-lines mb-4">
                                        <div className="cert-line"></div>
                                        <div className="cert-line cert-line--short"></div>
                                        <div className="cert-line"></div>
                                    </div>

                                    <p className="text-muted-custom small mb-5" style={{ lineHeight: '1.7' }}>
                                        Issued on {exp.certIssueDate}, upon successful completion of the {exp.title} {exp.type.toLowerCase()} program.
                                    </p>

                                    {/* View + Download buttons */}
                                    <div className="d-flex gap-3 flex-wrap justify-content-center">
                                        <a
                                            href={exp.certLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary-custom px-4 py-2 rounded-pill fw-semibold exp-cert-btn"
                                            onMouseEnter={() => setCertHovered(exp.id)}
                                            onMouseLeave={() => setCertHovered(null)}
                                        >
                                            <i className="fa-solid fa-eye me-2"></i>
                                            View
                                        </a>
                                        <a
                                            href={exp.certLink}
                                            download={exp.certFileName}
                                            className="btn btn-outline-custom px-4 py-2 rounded-pill fw-semibold"
                                        >
                                            <i className="fa-solid fa-download me-2"></i>
                                            Download
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Experience;
