import { motion } from 'framer-motion';
import { Heart, Coffee, Globe, Camera } from 'lucide-react';

const Community = () => {
    const activities = [
        { icon: Coffee, title: "Copos Pós-Treino", desc: "A tradição do 3º tempo é sagrada. Convertemos o suor em convívio." },
        { icon: Globe, title: "Iniciativas APUDD", desc: "Apoiamos o crescimento da modalidade em Portugal com a Federação." },
        { icon: Camera, title: "Torneios & Eventos", desc: "Participamos em competições nacionais e organizamos os nossos beernicks." },
        { icon: Heart, title: "Team Building", desc: "Fins de semana dedicados a fortalecer os laços da nossa família." }
    ];

    return (
        <section id="community" style={{ background: 'linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url("https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80") center/cover fixed' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="section-title">Comunidade</h2>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
                        "Se estás farto dos desportos tradicionais, o Ultimate Frisbee é para ti! Pelo menos experimenta a bárbara experiência."
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {activities.map((act, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card"
                            style={{ padding: '2rem', textAlign: 'center' }}
                        >
                            <div style={{ color: 'var(--accent)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                                <act.icon size={40} />
                            </div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{act.title}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{act.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    style={{ marginTop: '5rem', padding: '3rem' }}
                    className="glass-card"
                >
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>O Espírito do Jogo</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                                No Ultimate, não há árbitros. O fair-play e a comunicação entre jogadores são fundamentais. É esta cultura que levamos para fora de campo, criando amizades que duram uma vida.
                            </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <img src="https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80" alt="Team" style={{ width: '100%', borderRadius: '0.5rem' }} />
                            <img src="https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?auto=format&fit=crop&q=80" alt="Drink" style={{ width: '100%', borderRadius: '0.5rem' }} />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Community;
