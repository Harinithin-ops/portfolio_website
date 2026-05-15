import React from 'react';

const Footer = () => {
    return (
        <footer className="footer py-4 bg-secondary-bg border-top">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-4 text-center text-md-start mb-3 mb-md-0">
                        <a className="navbar-brand fw-bold fs-4 text-white text-decoration-none" href="#home">HN.</a>
                    </div>
                    <div className="col-md-4 text-center mb-3 mb-md-0">
                        <p className="mb-0 text-muted-custom small">&copy; {new Date().getFullYear()} Hari Nithin. All rights reserved.</p>
                    </div>
                    <div className="col-md-4 text-center text-md-end">
                        <div className="footer-links d-flex justify-content-center justify-content-md-end gap-4">
                            <a href="#home" className="text-muted-custom text-decoration-none hover-text-primary small fw-medium">Home</a>
                            <a href="#about" className="text-muted-custom text-decoration-none hover-text-primary small fw-medium">About</a>
                            <a href="#projects" className="text-muted-custom text-decoration-none hover-text-primary small fw-medium">Projects</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
