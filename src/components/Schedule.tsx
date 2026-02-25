import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';

const Schedule = () => {
    const sessions = [
        { day: "Terça-feira", time: "19:00 - 21:00", loc: "Alameda da Universidade", type: "Relva / Open" },
        { day: "Quinta-feira", time: "19:00 - 21:00", loc: "Alameda da Universidade", type: "Relva / Iniciantes" },
        { day: "Sábado / Domingo", time: "Horário variável", loc: "Jamor (Geralmente)", type: "Relva / Ocasional", note: "Sessões nem sempre garantidas - confirmar via Instagram" }
    ];

    return (
        <section id="training" style={{ backgroundColor: '#131c2e' }}>
            <div className="container">
                <h2 className="section-title">Treinos</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {sessions.map((session, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card"
                            style={{ padding: '2rem' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ color: 'var(--accent)' }}>{session.day}</h3>
                                <span style={{ fontSize: '0.8rem', background: 'rgba(246, 173, 85, 0.1)', color: 'var(--accent)', padding: '0.2rem 0.8rem', borderRadius: '1rem' }}>
                                    {session.type}
                                </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)' }}>
                                    <Clock size={18} />
                                    <span>{session.time}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)' }}>
                                    <MapPin size={18} />
                                    <span>{session.loc}</span>
                                </div>
                                {session.note && (
                                    <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--accent)', fontStyle: 'italic' }}>
                                        * {session.note}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                        Não precisas de trazer nada para além de roupa desportiva e água. O disco e a diversão são por nossa conta!
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Schedule;
