import { motion } from 'framer-motion';
import { ShoppingBag, Zap, Coffee, Layers, CreditCard, Smartphone, Utensils, Store } from 'lucide-react';
import TiltCard from './TiltCard';

const MotionDiv = motion.div;

const Services = () => {
    const services = [
        {
            title: 'Court Rental',
            icon: <Layers size={40} />,
            desc: '3 indoor courts, open 24/7.'
        },
        {
            title: 'Phone & Online Booking',
            icon: <Smartphone size={40} />,
            desc: 'Easy and flexible booking options.'
        },
        {
            title: 'Card & QR Payments',
            icon: <CreditCard size={40} />,
            desc: 'Multiple payment options for your convenience.'
        },
        {
            title: 'Racket Gutting',
            icon: <Zap size={40} />,
            desc: 'Fast, pro-level stringing services.'
        },
        {
            title: 'Equipment Shop',
            icon: <ShoppingBag size={40} />,
            desc: 'Rackets, shuttles, grips & more.'
        },
        {
            title: 'Juice Bar',
            icon: <Coffee size={40} />,
            desc: 'Fresh juices & energy drinks.'
        },
        {
            title: 'Restaurant',
            icon: <Utensils size={40} />,
            desc: 'Tasty meals on-site.'
        },
        {
            title: 'Mini Mart',
            icon: <Store size={40} />,
            desc: 'Snacks & essentials.'
        },
    ];

    return (
        <section id="services" className="section-padding" style={{ position: 'relative' }}>
            <div className="container">
                <MotionDiv
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, amount: 0.3 }}
                    style={{ textAlign: 'center', marginBottom: '3.25rem' }}
                >
                    <div className="section-eyebrow">Facilities &amp; Amenities</div>
                    <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.6rem)' }}>
                        <span className="text-gradient">Our Premium Services</span>
                    </h2>
                </MotionDiv>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.75rem' }}>
                    {services.map((service, index) => (
                        <MotionDiv
                            key={service.title}
                            initial={{ opacity: 0, scale: 0.88, y: 24 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            <TiltCard
                                className="card-glass"
                                onClick={() => {
                                    if (service.title === 'Racket Gutting') {
                                        const element = document.getElementById('stringing');
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }
                                }}
                                style={{
                                    padding: '2.25rem 1.75rem',
                                    borderRadius: '24px',
                                    textAlign: 'center',
                                    cursor: service.title === 'Racket Gutting' ? 'pointer' : 'default',
                                    overflow: 'hidden',
                                    height: '100%'
                                }}
                            >
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: '20%',
                                    right: '20%',
                                    height: '2px',
                                    background: 'linear-gradient(90deg, transparent, rgba(120, 220, 202, 0.5), transparent)'
                                }} />
                                <MotionDiv
                                    whileHover={{ scale: 1.12, rotate: 4 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                                    style={{
                                        width: '78px',
                                        height: '78px',
                                        borderRadius: '22px',
                                        background: 'linear-gradient(135deg, rgba(120, 220, 202, 0.18), rgba(251, 202, 63, 0.16))',
                                        border: '1px solid rgba(120, 220, 202, 0.25)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 1.4rem auto',
                                        color: 'var(--brand-teal)',
                                        boxShadow: '0 8px 24px rgba(120, 220, 202, 0.12)',
                                        transform: 'translateZ(24px)'
                                    }}
                                >
                                    {service.icon}
                                </MotionDiv>
                                <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-light)', fontSize: '1.15rem' }}>{service.title}</h3>
                                <p style={{ color: 'var(--text-gray)', lineHeight: '1.6', fontSize: '0.93rem' }}>{service.desc}</p>
                                {service.title === 'Racket Gutting' && (
                                    <span style={{
                                        display: 'inline-block',
                                        marginTop: '0.9rem',
                                        fontSize: '0.78rem',
                                        fontWeight: '700',
                                        color: 'var(--brand-teal)',
                                        letterSpacing: '0.04em'
                                    }}>
                                        Explore Stringing →
                                    </span>
                                )}
                            </TiltCard>
                        </MotionDiv>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
