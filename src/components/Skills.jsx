import React from 'react';

const SkillBadge = ({ name, iconClass, isSecondary }) => (
    <div className="skill-badge">
        <i className={`${iconClass} ${isSecondary ? 'text-secondary-accent' : 'text-primary-accent'}`} />
        <span>{name}</span>
    </div>
);

const categories = [
    {
        icon: 'fa-solid fa-layer-group',
        accent: 'text-primary-accent',
        bg: 'rgba(16, 185, 129, 0.1)',
        title: 'Frontend Development',
        delay: 100,
        skills: [
            { name: 'HTML5',       iconClass: 'fa-brands fa-html5' },
            { name: 'CSS3',        iconClass: 'fa-brands fa-css3-alt' },
            { name: 'JavaScript',  iconClass: 'fa-brands fa-js' },
            { name: 'React.js',    iconClass: 'fa-brands fa-react' },
            { name: 'Bootstrap 5', iconClass: 'fa-brands fa-bootstrap' },
        ],
    },
    {
        icon: 'fa-solid fa-server',
        accent: 'text-secondary-accent',
        bg: 'rgba(52, 211, 153, 0.1)',
        title: 'Backend Architecture',
        delay: 200,
        isSecondary: true,
        skills: [
            { name: 'Node.js',    iconClass: 'fa-brands fa-node-js' },
            { name: 'Python',     iconClass: 'fa-brands fa-python' },
        ],
    },
    {
        icon: 'fa-solid fa-database',
        accent: 'text-primary-accent',
        bg: 'rgba(16, 185, 129, 0.1)',
        title: 'Database Management',
        delay: 300,
        skills: [
            { name: 'MongoDB',    iconClass: 'fa-solid fa-leaf' },
            { name: 'SQL / MySQL',iconClass: 'fa-solid fa-database' },
        ],
    },
    {
        icon: 'fa-solid fa-wrench',
        accent: 'text-secondary-accent',
        bg: 'rgba(52, 211, 153, 0.1)',
        title: 'Development Tools',
        delay: 400,
        isSecondary: true,
        skills: [
            { name: 'Git',     iconClass: 'fa-brands fa-git-alt' },
            { name: 'GitHub',  iconClass: 'fa-brands fa-github' },
            { name: 'VS Code', iconClass: 'fa-solid fa-code' },
        ],
    },
];

const Skills = () => (
    <section id="skills" className="section-padding bg-secondary-bg">
        <div className="container">

            <div className="section-title text-center mb-5" data-aos="fade-up">
                <h2>Technical Expertise</h2>
                <div className="underline" />
            </div>

            {/* single row — 4 equal columns */}
            <div className="skills-grid">
                {categories.map(({ icon, accent, bg, title, delay, isSecondary, skills }) => (
                    <div
                        key={title}
                        className="skill-category glass-card skills-col"
                        data-aos="fade-up"
                        data-aos-delay={delay}
                    >
                        {/* category header */}
                        <div className="skills-col-header">
                            <div
                                className="category-icon d-inline-flex align-items-center justify-content-center rounded-circle"
                                style={{ width: 56, height: 56, background: bg }}
                            >
                                <i className={`${icon} ${accent} fs-4`} />
                            </div>
                            <h5 className="fw-bold mb-0">{title}</h5>
                        </div>

                        {/* divider */}
                        <div className="skills-divider" />

                        {/* badges */}
                        <div className="skills-badge-wrap">
                            {skills.map(s => (
                                <SkillBadge key={s.name} {...s} isSecondary={isSecondary} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    </section>
);

export default Skills;
