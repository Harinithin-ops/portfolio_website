import React from 'react';

const certificates = [
    {
        id: 1,
        title: "Introduction to Data Science",
        issuer: "Coursera",
        date: "2023",
        icon: "fa-chart-pie",
        color: "text-primary-accent",
        link: "/certificates/Coursera introduction to data science.pdf"
    },
    {
        id: 2,
        title: "Data Analysis with R",
        issuer: "Course Certification",
        date: "2023",
        icon: "fa-chart-bar",
        color: "text-secondary-accent",
        link: "/certificates/Data Analysis with R.pdf"
    },
    {
        id: 3,
        title: "Data Analytics Job Simulation",
        issuer: "Forage",
        date: "2024",
        icon: "fa-briefcase",
        color: "text-primary-accent",
        link: "/certificates/Data Analytics Job Simulation.pdf"
    },
    {
        id: 4,
        title: "Tata Data Visualization",
        issuer: "Tata Virtual Program",
        date: "2024",
        icon: "fa-chart-line",
        color: "text-secondary-accent",
        link: "/certificates/tata_completion_certificate.pdf"
    },
    {
        id: 5,
        title: "Core Java",
        issuer: "Course Certification",
        date: "2023",
        icon: "fa-mug-hot",
        color: "text-primary-accent",
        link: "/certificates/Core Java.pdf"
    },
    {
        id: 6,
        title: "Mastering MongoDB 7.0",
        issuer: "Database Certification",
        date: "2024",
        icon: "fa-database",
        color: "text-secondary-accent",
        link: "/certificates/Mastering MongoDB 7.0.pdf"
    },
    {
        id: 7,
        title: "Oracle SQL Databases",
        issuer: "Database Certification",
        date: "2024",
        icon: "fa-server",
        color: "text-primary-accent",
        link: "/certificates/Oracle SQL Databases.pdf"
    },
    {
        id: 8,
        title: "DevOps Complete Course",
        issuer: "Tech Certification",
        date: "2024",
        icon: "fa-network-wired",
        color: "text-secondary-accent",
        link: "/certificates/DevOps Complete Course.pdf"
    },
    {
        id: 9,
        title: "Getting Started with Git and GitHub",
        issuer: "Coursera",
        date: "2023",
        icon: "fa-code-branch",
        color: "text-primary-accent",
        link: "/certificates/Getting Started with Git and GitHub.pdf"
    }
];

const Certifications = () => {
    return (
        <section id="certifications" className="section-padding">
            <div className="container">
                <div className="section-title text-center mb-5" data-aos="fade-up">
                    <h2>Certifications</h2>
                    <div className="underline"></div>
                </div>
                
                <div className="row g-4 justify-content-center">
                    {certificates.map((cert, index) => (
                        <div className="col-md-6 col-lg-4" key={cert.id} data-aos="fade-up" data-aos-delay={(index % 3 + 1) * 100}>
                            <div className="glass-card cert-card p-4 p-lg-5 h-100 d-flex flex-column text-center rounded-4 transition-transform hover-lift">
                                <i className={`fa-solid ${cert.icon} fa-3x ${cert.color} mb-4`}></i>
                                <h5 className="fw-bold mb-2">{cert.title}</h5>
                                <p className="text-muted-custom small mb-2">{cert.issuer}</p>
                                <p className="text-secondary-accent small fw-medium mb-4">Completed: {cert.date}</p>
                                <a 
                                    href={cert.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="btn btn-outline-custom btn-sm mt-auto mx-auto rounded-pill px-4 py-2 fw-medium"
                                >
                                    View Certificate
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
