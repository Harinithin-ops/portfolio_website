import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);

    useEffect(() => {
        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;
        let animationFrameId;

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly update dot
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            }
        };

        const render = () => {
            // Lerp ring position towards mouse
            ringX += (mouseX - ringX) * 0.15; // 0.15 gives a smooth trailing effect
            ringY += (mouseY - ringY) * 0.15;

            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
            }

            animationFrameId = requestAnimationFrame(render);
        };
        
        render();

        const onMouseDown = () => setIsClicking(true);
        const onMouseUp = () => setIsClicking(false);

        const onMouseOver = (e) => {
            const isClickable = e.target.tagName.toLowerCase() === 'a' || 
                                e.target.tagName.toLowerCase() === 'button' || 
                                e.target.closest('a') || 
                                e.target.closest('button') ||
                                e.target.classList.contains('form-control') ||
                                e.target.classList.contains('glass-card');
            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        window.addEventListener('mouseover', onMouseOver);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            window.removeEventListener('mouseover', onMouseOver);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    // Return early without rendering on mobile/touch screens
    if (typeof window !== 'undefined' && window.innerWidth < 992) {
        return null;
    }

    return (
        <>
            <div ref={dotRef} className={`custom-cursor-dot ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''}`} />
            <div ref={ringRef} className={`custom-cursor-ring ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''}`} />
        </>
    );
};

export default CustomCursor;
