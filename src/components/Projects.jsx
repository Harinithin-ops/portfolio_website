import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [
    {
        title: "AI Voice Assistant",
        description: "A sophisticated voice-controlled platform using NLP to automate browser tasks and data fetching. Features real-time speech recognition and a neural-styled dashboard.",
        tags: ["React", "Python", "FastAPI", "Web Speech API"],
        image: "/ai_voice_assistant_mockup_1778842016016.png",
        color: "#10b981",
        liveLink: "https://ai-voice-assistant-alpha-kohl.vercel.app/",
        githubLink: "https://github.com/Harinithin-ops/ai-voice-assistant"
    },
    {
        title: "QR Based Food Ordering System",
        description: "A contactless, QR-driven food ordering platform enabling diners to scan, browse, and place orders directly from their table. Built with a real-time Supabase backend for instant kitchen updates, dynamic cart management, and a secure admin panel protected by email OTP verification.",
        tags: ["React", "Vite", "Supabase", "Bootstrap", "Framer Motion"],
        image: "/kavitha_hotel_mockup_1778997222119.png",
        color: "#059669",
        liveLink: "https://kavithahotel.vercel.app/",
        githubLink: "https://github.com/Harinithin-ops/qr_order_table"
    },
    {
        title: "Loop",
        description: "A premium AI-assisted social media platform featuring a sleek dark interface with an infinite-scroll home feed, short-form Reels, real-time messaging, and a smart AI assistant. Built with Next.js and Supabase for seamless social discovery and creator engagement.",
        tags: ["Next.js", "Supabase", "Tailwind CSS", "Framer Motion"],
        image: "/loop_social_media_mockup_1783354191148.png",
        color: "#e2e8f0",
        liveLink: "https://loop-ochre-gamma.vercel.app/",
        githubLink: "https://github.com/Harinithin-ops/qr_order_table"
    },
    {
        title: "E-Commerce Nexus",
        description: "A premium shopping experience with high-end fashion products, featuring seamless Stripe integration and a custom admin dashboard for inventory management.",
        tags: ["React", "Html", "Css", "Vite"],
        image: "/ecommerce_platform_mockup_1778842039500.png",
        color: "#059669",
        liveLink: "https://e-commercewebsite-theta.vercel.app/",
        githubLink: "https://github.com/Harinithin-ops/e-commercewebsite"
    },
    {
        title: "Clash of Clans User Tracker",
        description: "A high-performance analytics dashboard for Clash of Clans players, featuring real-time data integration, advanced army statistics, and a sleek glassmorphism UI.",
        tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
        image: "/clash_of_clans_user_tracker_mockup_1778938278406.png",
        color: "#059669",
        liveLink: "https://clash-of-clans-user-teacker.vercel.app/",
        githubLink: "https://github.com/Harinithin-ops/clash_of_clans_user_teacker"
    },
    {
        title: "Kavitha Hotel",
        description: "A premium full-stack platform for a luxury pure-vegetarian South Indian restaurant. Features a sleek glassmorphic UI, dynamic menu exploring, real-time table reservations, and an admin panel with secure email OTP verification and review moderation.",
        tags: ["React", "Vite", "Supabase", "Bootstrap", "Framer Motion"],
        image: "/kavitha_hotel_mockup_1778997222119.png",
        color: "#059669",
        liveLink: "https://kavitha-hotel.vercel.app/",
        githubLink: "https://github.com/Harinithin-ops/kavitha_hotel"
    }
];

const ProjectCard = ({ project, index, progress, numCards }) => {
    // The section has 50vh of extra scrolling space at the end (half of the previous 100vh)
    const extraSpaceVH = 50; 
    const sectionHeightVH = (numCards * 100) + extraSpaceVH;
    const scrollableDistanceVH = sectionHeightVH - 100;
    
    // Each card takes exactly 100vh to scroll up and stick
    const scrollPerCard = 100 / scrollableDistanceVH;
    const start = index * scrollPerCard;
    
    // Increased drop for a more dramatic depth effect like the Webflow reference
    const dropPerCard = 0.08;
    const totalDrop = ((1 - start) / scrollPerCard) * dropPerCard;
    const targetScale = 1 - totalDrop;
    
    // Increased opacity for stronger shadowing
    const opacityPerCard = 0.2;
    const totalOpacity = ((1 - start) / scrollPerCard) * opacityPerCard;
    const targetOpacity = Math.min(0.8, totalOpacity);
    
    // Continuous transformation
    const scale = useTransform(progress, [start, 1], [1, targetScale]);
    const darkenOpacity = useTransform(progress, [start, 1], [0, targetOpacity]);

    return (
        <div className="card-container w-100" style={{ position: "sticky", top: 0, height: "100vh", zIndex: index }}>
            <motion.div 
                style={{ 
                    scale, 
                    // Absolute positioning ensures perfect anchoring from the top of the viewport
                    position: "absolute",
                    top: `calc(15vh + ${index * 40}px)`, 
                    left: 0,
                    right: 0,
                    margin: "0 auto",
                    transformOrigin: 'top center',
                    backgroundColor: "var(--bg-secondary)",
                    border: "1px solid var(--card-border)",
                    borderRadius: "32px",
                    boxShadow: "0 30px 100px rgba(0,0,0,0.8)"
                }}
                className="project-stack-card overflow-hidden"
            >
                {/* Darkening Layer */}
                <motion.div 
                    style={{ 
                        opacity: darkenOpacity,
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: "#000",
                        zIndex: 10,
                        pointerEvents: "none"
                    }}
                />

                <div className="row g-0 h-100 position-relative" style={{ zIndex: 1 }}>
                    <div className="col-lg-6 p-4 p-md-5 d-flex flex-column justify-content-center">
                        <div className="mb-4">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div className="project-number text-primary-accent fw-bold" style={{ fontSize: '1.5rem', opacity: 0.5 }}>0{index + 1}</div>
                                <h3 className="fw-bold m-0" style={{ color: project.color }}>{project.title}</h3>
                            </div>
                            <p className="text-muted-custom mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.8' }}>{project.description}</p>
                            <div className="d-flex flex-wrap gap-2 mb-4">
                                {project.tags.map(tag => (
                                    <span key={tag} className="badge tech-badge">{tag}</span>
                                ))}
                            </div>
                        </div>
                        <div className="mt-4 d-flex gap-3">
                            <a 
                                href={project.liveLink || "#"} 
                                target={project.liveLink && project.liveLink !== "#" ? "_blank" : undefined}
                                rel={project.liveLink && project.liveLink !== "#" ? "noopener noreferrer" : undefined}
                                className="btn btn-primary-custom px-4"
                            >
                                Live Demo <i className="fa-solid fa-external-link ms-2 small"></i>
                            </a>
                            <a 
                                href={project.githubLink || "#"} 
                                target={project.githubLink && project.githubLink !== "#" ? "_blank" : undefined}
                                rel={project.githubLink && project.githubLink !== "#" ? "noopener noreferrer" : undefined}
                                className="btn btn-outline-custom px-4"
                            >
                                GitHub <i className="fa-brands fa-github ms-2"></i>
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-6 d-none d-lg-block position-relative">
                        <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-100 h-100 object-fit-cover"
                        />
                        <div className="img-overlay-gradient position-absolute top-0 left-0 w-100 h-100" style={{ background: "linear-gradient(to right, var(--bg-secondary) 0%, transparent 25%)" }}></div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const Projects = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Height is exactly 100vh per card + 50vh of extra scrolling space
    const sectionHeight = `${(projects.length * 100) + 50}vh`;

    return (
        <>
            <section id="projects" ref={containerRef} className="projects-stack-section" style={{ height: sectionHeight, position: "relative" }}>
                <div className="sticky-title-container pt-5 pb-2 sticky-top" style={{ zIndex: 100, background: "linear-gradient(to bottom, var(--bg-main) 70%, transparent)", pointerEvents: "none" }}>
                    <div className="container text-center">
                        <motion.div 
                            style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                            className="section-title mb-0"
                        >
                            <h2>Featured Projects</h2>
                            <div className="underline"></div>
                        </motion.div>
                    </div>
                </div>
                
                <div className="stack-container" style={{ position: "relative", maxWidth: "1200px", margin: "0 auto" }}>
                    {projects.map((project, index) => (
                        <ProjectCard 
                            key={index} 
                            project={project} 
                            index={index} 
                            progress={scrollYProgress}
                            numCards={projects.length}
                        />
                    ))}
                </div>
            </section>
            
            
        </>
    );
};

export default Projects;
