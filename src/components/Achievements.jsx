import React from 'react';
import Counter from './Counter';

const Achievements = () => {
    return (
        <section className="achievements py-1 bg-secondary-bg">
            <div className="container">
                <div className="row g-4 text-center">
                    <Counter target={50} label="Projects" icon="fa-code-commit" colorClass="text-primary-accent" delay={100} />
                    <Counter target={150} label="Commits" icon="fa-github" colorClass="text-secondary-accent" delay={200} />
                    <Counter target={15} label="Tech Learned" icon="fa-laptop-code" colorClass="text-primary-accent" delay={300} />
                    <Counter target={5} label="Hackathons" icon="fa-trophy" colorClass="text-secondary-accent" delay={400} />
                </div>
            </div>
        </section>
    );
};

export default Achievements;
