import { motion } from 'framer-motion';

interface MemberProps {
    name: string;
    role: string;
    since?: string;
}

const Members = ({ t, language }: { t: any, language: string }) => {
    const members: MemberProps[] = [
        { name: "Tiago", role: t.roles.president, since: "2015" },
        { name: "Sofia", role: t.roles.v_president, since: "2016" },
        { name: "João", role: t.roles.treasurer, since: "2017" },
        { name: "Ana", role: t.roles.captain, since: "2018" },
        { name: "Pedro", role: t.roles.player, since: "2019" },
        { name: "Marta", role: t.roles.player, since: "2020" },
        { name: "Lucas", role: t.roles.player, since: "2021" },
        { name: "Inês", role: t.roles.player, since: "2022" },
        { name: "Miguel", role: t.roles.player, since: "2023" },
        { name: "Bia", role: t.roles.player, since: "2024" },
    ];

    return (
        <section id="members">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="section-title">{t.title}</h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
                        {t.desc}
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {members.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (i % 5) * 0.1 }}
                            className="glass-card"
                            style={{ padding: '1.5rem', textAlign: 'center' }}
                        >
                            <div style={{
                                width: '60px',
                                height: '60px',
                                backgroundColor: 'var(--primary-light)',
                                borderRadius: '50%',
                                margin: '0 auto 1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                                color: 'var(--accent)'
                            }}>
                                {member.name.charAt(0)}
                            </div>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>{member.name}</h3>
                            <p style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: '600' }}>{member.role}</p>
                            {member.since && (
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                                    {language === 'pt' ? 'Membro desde' : 'Member since'} {member.since}
                                </p>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                    <a href="#join" className="btn-primary" style={{ textDecoration: 'none' }}>
                        {language === 'pt' ? 'Quero Pertencer' : 'I Want to Join'}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Members;
