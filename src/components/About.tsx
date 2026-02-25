import { motion } from 'framer-motion';
import { Users, Trophy, Heart, ShieldCheck } from 'lucide-react';

const About = () => {
    const features = [
        { icon: <Users size={32} />, title: "Inclusão", desc: "Aberto a todos, desde o nível zero a jogadores experientes." },
        { icon: <Heart size={32} />, title: "Espírito", desc: "Mais que uma equipa, somos uma família unida pelo desporto." },
        { icon: <ShieldCheck size={32} />, title: "Fair Play", desc: "O 'Spirit of the Game' é a alma do Ultimate Frisbee." },
        { icon: <Trophy size={32} />, title: "Ambição", desc: "Treinamos para ser uma das melhores equipas de Portugal." }
    ];

    return (
        <section id="about" className="container">
            <h2 className="section-title">Quem Somos</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                        O Disc'Over Lisboa nasceu em 2015 como a primeira equipa de Ultimate Frisbee virada para a vertente de <strong>relva</strong> em Portugal.
                    </p>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Baseados na Alameda da Universidade, promovemos um ambiente de participação total, onde Erasmus, trabalhadores e curiosos se encontram para descobrir um dos desportos que mais cresce no mundo.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        {features.map((f, i) => (
                            <div key={i} className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent)' }}>
                                <div style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>{f.icon}</div>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{f.title}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass-card"
                    style={{ height: '400px', overflow: 'hidden', position: 'relative' }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1544919396-104908075677?auto=format&fit=crop&q=80"
                        alt="Ultimate Frisbee Action"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
                    />
                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                            "Mais que um grupo de amigos, somos uma família."
                        </h3>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
