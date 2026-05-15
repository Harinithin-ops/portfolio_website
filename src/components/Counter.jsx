import React, { useEffect, useRef, useState } from 'react';

const Counter = ({ target, label, icon, colorClass, delay }) => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                let start = 0;
                const duration = 2000;
                const increment = target / (duration / 16); // 60fps
                
                const updateCounter = () => {
                    start += increment;
                    if (start < target) {
                        setCount(Math.ceil(start));
                        requestAnimationFrame(updateCounter);
                    } else {
                        setCount(target);
                    }
                };
                updateCounter();
                observer.disconnect();
            }
        });

        if (counterRef.current) observer.observe(counterRef.current);
        return () => observer.disconnect();
    }, [target]);

    return (
        <div className="col-6 col-md-3" data-aos="fade-up" data-aos-delay={delay}>
            <div className="achievement-card p-2" ref={counterRef}>
                <i className={`fa-solid ${icon} fa-2x ${colorClass} mb-2`}></i>
                <h3 className="fw-bold mb-1 display-6"><span>{count}</span>+</h3>
                <p className="text-muted-custom mb-0 small text-uppercase tracking-wide">{label}</p>
            </div>
        </div>
    );
};

export default Counter;
