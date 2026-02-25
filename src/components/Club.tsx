import { motion } from 'framer-motion';
import { Shield, CreditCard, MapPin, Users } from 'lucide-react';

const Club = () => {
    const board = [
        { role: "Presidente", name: "Por Definir" },
        { role: "Vice-Presidente", name: "Por Definir" },
        { role: "Tesoureiro", name: "Por Definir" }
    ];

    return (
        <section id="club" style={{ backgroundColor: '#0f172a' }}>
            <div className="container">
                <h2 className="section-title">O Clube</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Shield className="text-accent" size={32} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.8rem' }}>Estrutura & Sócios</h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                            O Disc'Over Lisboa é um clube fundado no espírito de comunidade. Estamos a crescer e a formalizar a nossa estrutura para apoiar o desenvolvimento do Ultimate em Lisboa.
                        </p>

                        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <CreditCard color="var(--accent)" size={20} />
                                <h4 style={{ fontWeight: 'bold' }}>Quotas / Fees</h4>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                Mantemos os custos o mais baixo possível. Atualmente, os treinos em locais públicos são gratuitos. Contribuições são usadas para material e inscrições em torneios.
                            </p>
                        </div>

                        <div className="glass-card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <MapPin color="var(--accent)" size={20} />
                                <h4 style={{ fontWeight: 'bold' }}>Sede</h4>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                A nossa sede principal é o campo. Alameda da Universidade, 1649-013 Lisboa.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Users className="text-accent" size={32} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.8rem' }}>Organização</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {board.map((member, i) => (
                                <div key={i} className="glass-card" style={{ padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: '600', color: 'var(--accent)' }}>{member.role}</span>
                                    <span style={{ color: 'var(--text-muted)' }}>{member.name}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            <p>Os estatutos do clube estão disponíveis para consulta por qualquer sócio mediante pedido via email.</p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Club;
