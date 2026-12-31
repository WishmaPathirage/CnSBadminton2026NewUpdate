import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, Award, ShieldCheck, Phone, CreditCard, X, ChevronRight, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';
import CryptoJS from 'crypto-js';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { useAuth } from '../context/AuthContext';
import TiltCard from './TiltCard';

const MEMBERSHIP_PLANS = [
    {
        title: 'Silver',
        daysPerWeek: '2 Days',
        hoursPerDay: '2 Hours',
        hoursPerWeek: '4 Hours',
        hoursPerMonth: '16 Hours',
        ratePerHour: 'Rs. 900',
        monthlyFee: 14400,
        monthlyFeeLabel: 'Rs. 14,400',
        color: '#cbd5e1',
        accentBg: 'rgba(203, 213, 225, 0.1)',
        badge: null,
    },
    {
        title: 'Gold',
        daysPerWeek: '3 Days',
        hoursPerDay: '2 Hours',
        hoursPerWeek: '6 Hours',
        hoursPerMonth: '24 Hours',
        ratePerHour: 'Rs. 850',
        monthlyFee: 20400,
        monthlyFeeLabel: 'Rs. 20,400',
        color: '#FBCA3F',
        accentBg: 'rgba(251, 202, 63, 0.12)',
        badge: 'Most Popular',
    },
    {
        title: 'Platinum',
        daysPerWeek: '4 Days',
        hoursPerDay: '2 Hours',
        hoursPerWeek: '8 Hours',
        hoursPerMonth: '32 Hours',
        ratePerHour: 'Rs. 800',
        monthlyFee: 25600,
        monthlyFeeLabel: 'Rs. 25,600',
        color: '#78DCCA',
        accentBg: 'rgba(120, 220, 202, 0.12)',
        badge: 'Pro Value',
    },
];

const MEMBERSHIP_TERMS = [
    'Membership fees must be paid in full at the beginning of each membership month.',
    'Each membership is valid for one calendar month.',
    'Playing days and time slots must be mutually agreed upon with management.',
    'Members are entitled to the playing hours allocated under their selected package.',
    'Unused membership hours will not be carried forward to the following month.',
    'Cancellation requests or schedule changes must be communicated to management at least 24 hours in advance.',
    'Additional playing hours are subject to court availability, management approval and applicable charges.',
    'Memberships are issued to registered players and are non-transferable without prior management approval.',
];

const MANAGEMENT_PHONE = '+94 77 798 3264';
const MANAGEMENT_TEL = 'tel:+94777983264';

const Memberships = () => {
    const { currentUser } = useAuth();
    const detailsRef = useRef(null);

    const [selectedPlanTitle, setSelectedPlanTitle] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [memberDetails, setMemberDetails] = useState({
        name: '',
        email: '',
        phone: '',
    });

    useEffect(() => {
        if (currentUser) {
            setMemberDetails((prev) => ({
                name: prev.name || currentUser.name || currentUser.displayName || '',
                email: prev.email || currentUser.email || '',
                phone: prev.phone || currentUser.phone || '',
            }));
        }
    }, [currentUser]);

    const selectedPlan = MEMBERSHIP_PLANS.find((p) => p.title === selectedPlanTitle) || null;

    const handleSelectPlan = (title) => {
        if (selectedPlanTitle === title) {
            setSelectedPlanTitle(null);
            return;
        }
        setSelectedPlanTitle(title);
        setTimeout(() => {
            detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
    };

    const handlePayHereSubmit = async (e) => {
        e.preventDefault();
        if (!selectedPlan || !currentUser) return;

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(memberDetails.email.trim())) {
            alert('Please enter a valid email address.');
            return;
        }

        const phoneRegex = /^\+[1-9]\d{7,14}$/;
        if (!phoneRegex.test(memberDetails.phone.trim())) {
            alert('Please enter a valid international phone number starting with + (e.g. +94771234567).');
            return;
        }

        setSubmitting(true);

        const orderId = `CNS-MEM-${Date.now()}`;
        const amountFormatted = selectedPlan.monthlyFee.toFixed(2);
        const currency = 'LKR';

        const merchantId = import.meta.env.VITE_PAYHERE_MERCHANT_ID || '252134';
        const merchantSecret =
            import.meta.env.VITE_PAYHERE_MERCHANT_SECRET ||
            'MTU3MzA5NDAxMDMxMTA2NjcyMzMxMjIzNDc5OTIyMTIxNjQ3ODUzNw==';
        const isSandbox =
            import.meta.env.VITE_PAYHERE_SANDBOX !== undefined
                ? import.meta.env.VITE_PAYHERE_SANDBOX === 'true'
                : false;

        // Best-effort log to dedicated membership_orders collection without blocking payment
        try {
            await addDoc(collection(db, 'membership_orders'), {
                orderId,
                plan: selectedPlan.title,
                daysPerWeek: selectedPlan.daysPerWeek,
                hoursPerDay: selectedPlan.hoursPerDay,
                hoursPerWeek: selectedPlan.hoursPerWeek,
                hoursPerMonth: selectedPlan.hoursPerMonth,
                ratePerHour: selectedPlan.ratePerHour,
                amount: selectedPlan.monthlyFee,
                userId: currentUser?.uid || 'guest',
                userName: memberDetails.name.trim(),
                userEmail: memberDetails.email.trim(),
                userPhone: memberDetails.phone.trim(),
                status: 'pending_payment',
                createdAt: new Date().toISOString(),
            });
        } catch (err) {
            console.warn('Membership order pre-log skipped:', err);
        }

        const hashedSecret = CryptoJS.MD5(merchantSecret).toString().toUpperCase();
        const hashString = `${merchantId}${orderId}${amountFormatted}${currency}${hashedSecret}`;
        const generatedHash = CryptoJS.MD5(hashString).toString().toUpperCase();

        const queryParams = new URLSearchParams({
            order_id: orderId,
            type: 'membership',
            plan: selectedPlan.title,
            amount: String(selectedPlan.monthlyFee),
            hours: selectedPlan.hoursPerMonth,
            name: memberDetails.name.trim(),
            email: memberDetails.email.trim(),
            phone: memberDetails.phone.trim(),
        }).toString();

        const checkoutUrl = isSandbox
            ? 'https://sandbox.payhere.lk/pay/checkout'
            : 'https://www.payhere.lk/pay/checkout';

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = checkoutUrl;

        const nameParts = memberDetails.name.trim().split(' ');
        const fields = {
            merchant_id: merchantId,
            return_url: `${window.location.origin}/#/payment/success?${queryParams}`,
            cancel_url: `${window.location.origin}/#/payment/cancel?order_id=${orderId}`,
            notify_url: 'https://cnsbadminton.lk/notify',
            order_id: orderId,
            items: `${selectedPlan.title} Monthly Membership (${selectedPlan.hoursPerMonth}/month)`,
            amount: amountFormatted,
            currency,
            first_name: nameParts[0] || 'Member',
            last_name: nameParts.slice(1).join(' ') || 'Player',
            email: memberDetails.email.trim(),
            phone: memberDetails.phone.trim(),
            address: 'No.38/2 Godaduwa Rd, Galle',
            city: 'Galle',
            country: 'Sri Lanka',
            hash: generatedHash,
        };

        for (const [key, value] of Object.entries(fields)) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = value;
            form.appendChild(input);
        }

        document.body.appendChild(form);
        form.submit();
    };

    return (
        <section id="memberships" className="section-padding">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true, amount: 0.25 }}
                    style={{ textAlign: 'center', marginBottom: '3.25rem' }}
                >
                    <div className="section-eyebrow">2027 Monthly Packages • Effective Jan 1, 2027</div>
                    <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.6rem)', color: 'white', marginBottom: '0.75rem' }}>
                        <span className="text-gradient">Monthly Memberships</span>
                    </h2>
                    <p style={{ color: 'var(--text-gray)', maxWidth: '620px', margin: '0 auto', fontSize: '1rem' }}>
                        Select any monthly package below to view full details, instructions, terms, and pay directly via PayHere.
                    </p>
                </motion.div>

                {/* Clean Plans Grid (Instructions & Terms remain hidden until a package is clicked) */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                    }}
                >
                    {MEMBERSHIP_PLANS.map((plan, index) => {
                        const isActive = selectedPlanTitle === plan.title;
                        return (
                            <motion.div
                                key={plan.title}
                                initial={{ opacity: 0, scale: 0.9, y: 28 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <TiltCard
                                    className="glass-panel"
                                    onClick={() => handleSelectPlan(plan.title)}
                                    style={{
                                        padding: '2.25rem 2rem',
                                        borderRadius: '24px',
                                        borderTop: `4px solid ${plan.color}`,
                                        border: isActive ? `2px solid ${plan.color}` : undefined,
                                        boxShadow: isActive ? `0 0 32px ${plan.accentBg}` : undefined,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        height: '100%',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', gap: '0.5rem' }}>
                                            <h3 style={{ fontSize: '1.7rem', color: plan.color, margin: 0 }}>{plan.title}</h3>
                                            {plan.badge && (
                                                <span
                                                    style={{
                                                        fontSize: '0.7rem',
                                                        fontWeight: '700',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: '0.08em',
                                                        padding: '4px 10px',
                                                        borderRadius: '999px',
                                                        background: plan.accentBg,
                                                        border: `1px solid ${plan.color}`,
                                                        color: plan.color,
                                                    }}
                                                >
                                                    {plan.badge}
                                                </span>
                                            )}
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '1rem' }}>
                                            <span style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.35rem)', fontWeight: '800', color: 'white', fontFamily: 'var(--font-display)' }}>
                                                {plan.monthlyFeeLabel}
                                            </span>
                                            <span style={{ fontSize: '0.88rem', color: 'var(--text-gray)' }}>/ month</span>
                                        </div>

                                        <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.92rem', marginBottom: '1.75rem' }}>
                                            {plan.daysPerWeek} / week • {plan.hoursPerMonth} / month • {plan.ratePerHour} / hr
                                        </p>
                                    </div>

                                    <motion.button
                                        type="button"
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        style={{
                                            width: '100%',
                                            padding: '0.9rem 1.25rem',
                                            backgroundColor: isActive ? plan.color : plan.accentBg,
                                            border: `1.5px solid ${plan.color}`,
                                            color: isActive ? '#05070b' : plan.color,
                                            borderRadius: '999px',
                                            fontWeight: '700',
                                            fontSize: '0.92rem',
                                            cursor: 'pointer',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '6px',
                                            transition: 'all 0.25s ease',
                                        }}
                                    >
                                        <span>{isActive ? 'Selected • Hide Details' : `Choose ${plan.title}`}</span>
                                        <ChevronRight size={16} />
                                    </motion.button>
                                </TiltCard>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Hidden by default — revealed ONLY when a package is clicked */}
                <div ref={detailsRef}>
                    <AnimatePresence mode="wait">
                        {selectedPlan && (
                            <motion.div
                                key={selectedPlan.title}
                                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                className="glass-panel"
                                style={{
                                    marginTop: '2.25rem',
                                    padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                                    borderRadius: '24px',
                                    border: `1.5px solid ${selectedPlan.color}`,
                                    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
                                }}
                            >
                                {/* Panel Header */}
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        flexWrap: 'wrap',
                                        gap: '1rem',
                                        paddingBottom: '1.25rem',
                                        marginBottom: '1.75rem',
                                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                                    }}
                                >
                                    <div>
                                        <span
                                            style={{
                                                fontSize: '0.72rem',
                                                fontWeight: '700',
                                                letterSpacing: '0.12em',
                                                textTransform: 'uppercase',
                                                color: selectedPlan.color,
                                            }}
                                        >
                                            Selected Package &amp; Checkout
                                        </span>
                                        <h3 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', color: '#ffffff', marginTop: '4px' }}>
                                            {selectedPlan.title} Membership —{' '}
                                            <span style={{ color: selectedPlan.color }}>{selectedPlan.monthlyFeeLabel}/mo</span>
                                        </h3>
                                    </div>

                                    <button
                                        type="button"
                                        aria-label="Close package details"
                                        onClick={() => setSelectedPlanTitle(null)}
                                        style={{
                                            width: '38px',
                                            height: '38px',
                                            borderRadius: '50%',
                                            background: 'rgba(255, 255, 255, 0.08)',
                                            border: '1px solid rgba(255, 255, 255, 0.16)',
                                            color: '#ffffff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <X size={18} />
                                    </button>
                                </div>

                                {/* Package Hours & Rate Breakdown Grid */}
                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                                        gap: '1rem',
                                        marginBottom: '2rem',
                                    }}
                                >
                                    {[
                                        { label: 'Days per Week', value: selectedPlan.daysPerWeek, icon: <CalendarDays size={16} color={selectedPlan.color} /> },
                                        { label: 'Hours per Day', value: selectedPlan.hoursPerDay, icon: <Clock size={16} color={selectedPlan.color} /> },
                                        { label: 'Hours per Week', value: selectedPlan.hoursPerWeek, icon: <Clock size={16} color={selectedPlan.color} /> },
                                        { label: 'Hours per Month', value: selectedPlan.hoursPerMonth, icon: <Award size={16} color={selectedPlan.color} /> },
                                        { label: 'Rate per Hour', value: selectedPlan.ratePerHour, icon: <CreditCard size={16} color={selectedPlan.color} /> },
                                    ].map((row) => (
                                        <div
                                            key={row.label}
                                            style={{
                                                padding: '0.95rem 1.1rem',
                                                borderRadius: '14px',
                                                background: 'rgba(255, 255, 255, 0.03)',
                                                border: '1px solid rgba(255, 255, 255, 0.08)',
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-gray)', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                                                {row.icon}
                                                {row.label}
                                            </div>
                                            <div style={{ color: '#ffffff', fontWeight: '800', fontSize: '1.1rem' }}>{row.value}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Two-Column Layout: Instructions + PayHere Form | Terms & Conditions */}
                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                                        gap: '2rem',
                                        alignItems: 'start',
                                    }}
                                >
                                    {/* Left: Instructions + Direct PayHere Checkout */}
                                    <div>
                                        <div
                                            style={{
                                                padding: '1.25rem',
                                                borderRadius: '16px',
                                                background: 'rgba(120, 220, 202, 0.08)',
                                                border: '1px solid rgba(120, 220, 202, 0.3)',
                                                marginBottom: '1.5rem',
                                            }}
                                        >
                                            <h4 style={{ color: 'var(--brand-teal)', fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Phone size={17} />
                                                Booking &amp; Payment Instructions
                                            </h4>
                                            <ol style={{ paddingLeft: '1.2rem', color: 'rgba(255,255,255,0.88)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                                                <li style={{ marginBottom: '0.45rem' }}>
                                                    Enter your details below and click <strong>Pay via PayHere</strong> to complete your monthly fee payment ({selectedPlan.monthlyFeeLabel}).
                                                </li>
                                                <li>
                                                    After completing payment, <strong>call our management on{' '}
                                                        <a href={MANAGEMENT_TEL} style={{ color: 'var(--brand-yellow)', fontWeight: '700', textDecoration: 'underline' }}>
                                                            {MANAGEMENT_PHONE}
                                                        </a></strong>{' '}
                                                    to discuss and finalize your preferred playing dates and time slots.
                                                </li>
                                            </ol>
                                        </div>

                                        {!currentUser ? (
                                            <div
                                                style={{
                                                    padding: '1.5rem',
                                                    borderRadius: '16px',
                                                    background: 'rgba(255, 255, 255, 0.03)',
                                                    border: '1px solid rgba(120, 220, 202, 0.28)',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <LogIn size={28} color="var(--brand-teal)" style={{ marginBottom: '0.65rem' }} />
                                                <h5 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '0.45rem' }}>
                                                    Sign In Required for PayHere Payment
                                                </h5>
                                                <p style={{ color: 'var(--text-gray)', fontSize: '0.86rem', marginBottom: '1.15rem', lineHeight: 1.5 }}>
                                                    Please sign in or create an account to subscribe to the <strong>{selectedPlan.title}</strong> package via PayHere.
                                                </p>
                                                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                                    <Link
                                                        to="/login"
                                                        className="btn-gradient"
                                                        style={{
                                                            padding: '0.75rem 1.5rem',
                                                            borderRadius: '999px',
                                                            fontWeight: 700,
                                                            fontSize: '0.88rem',
                                                            color: '#000',
                                                        }}
                                                    >
                                                        Sign In to Pay
                                                    </Link>
                                                    <Link
                                                        to="/register"
                                                        style={{
                                                            padding: '0.75rem 1.35rem',
                                                            borderRadius: '999px',
                                                            fontWeight: 700,
                                                            fontSize: '0.88rem',
                                                            color: 'var(--brand-teal)',
                                                            border: '1px solid rgba(120, 220, 202, 0.45)',
                                                        }}
                                                    >
                                                        Create Account
                                                    </Link>
                                                </div>
                                            </div>
                                        ) : (
                                        <form onSubmit={handlePayHereSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.45rem', color: 'var(--text-gray)', fontSize: '0.88rem' }}>
                                                    Full Name <span style={{ color: '#ff4444' }}>*</span>
                                                </label>
                                                <input
                                                    required
                                                    type="text"
                                                    className="glass-input"
                                                    value={memberDetails.name}
                                                    onChange={(e) => setMemberDetails({ ...memberDetails, name: e.target.value })}
                                                    placeholder="Enter your full name"
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.45rem', color: 'var(--text-gray)', fontSize: '0.88rem' }}>
                                                    Email Address <span style={{ color: '#ff4444' }}>*</span>
                                                </label>
                                                <input
                                                    required
                                                    type="email"
                                                    className="glass-input"
                                                    value={memberDetails.email}
                                                    onChange={(e) => setMemberDetails({ ...memberDetails, email: e.target.value })}
                                                    placeholder="example@domain.com"
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: '0.45rem', color: 'var(--text-gray)', fontSize: '0.88rem' }}>
                                                    Phone Number (e.g. +94771234567) <span style={{ color: '#ff4444' }}>*</span>
                                                </label>
                                                <input
                                                    required
                                                    type="tel"
                                                    className="glass-input"
                                                    value={memberDetails.phone}
                                                    onChange={(e) => {
                                                        let val = e.target.value;
                                                        if (val.length > 0 && val[0] !== '+') {
                                                            val = '+' + val.replace(/\D/g, '');
                                                        } else {
                                                            val = val.replace(/[^0-9+]/g, '');
                                                            if (val.indexOf('+', 1) !== -1) {
                                                                val = val.substring(0, 1) + val.substring(1).replace(/\+/g, '');
                                                            }
                                                        }
                                                        setMemberDetails({ ...memberDetails, phone: val });
                                                    }}
                                                    placeholder="+94771234567"
                                                />
                                            </div>

                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.5rem' }}>
                                                <motion.button
                                                    type="submit"
                                                    disabled={submitting}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="btn-gradient"
                                                    style={{
                                                        flex: '1 1 220px',
                                                        padding: '1rem 1.5rem',
                                                        borderRadius: '999px',
                                                        fontWeight: '800',
                                                        fontSize: '0.95rem',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        gap: '8px',
                                                        opacity: submitting ? 0.65 : 1,
                                                        cursor: submitting ? 'not-allowed' : 'pointer',
                                                    }}
                                                >
                                                    <CreditCard size={18} />
                                                    {submitting ? 'Redirecting to PayHere...' : `Pay ${selectedPlan.monthlyFeeLabel} via PayHere`}
                                                </motion.button>

                                                <a
                                                    href={MANAGEMENT_TEL}
                                                    style={{
                                                        flex: '0 1 auto',
                                                        padding: '1rem 1.25rem',
                                                        borderRadius: '999px',
                                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                                        background: 'rgba(255, 255, 255, 0.05)',
                                                        color: '#ffffff',
                                                        fontWeight: '600',
                                                        fontSize: '0.9rem',
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        gap: '7px',
                                                    }}
                                                >
                                                    <Phone size={16} color="var(--brand-yellow)" />
                                                    Call Management
                                                </a>
                                            </div>
                                        </form>
                                        )}
                                    </div>

                                    {/* Right: Membership Terms and Conditions */}
                                    <div
                                        style={{
                                            padding: '1.5rem',
                                            borderRadius: '18px',
                                            background: 'rgba(255, 255, 255, 0.025)',
                                            border: '1px solid rgba(255, 255, 255, 0.08)',
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.15rem' }}>
                                            <ShieldCheck size={20} color="var(--brand-teal)" />
                                            <h4 style={{ fontSize: '1.05rem', color: '#ffffff', margin: 0 }}>
                                                Membership Terms and Conditions
                                            </h4>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                            {MEMBERSHIP_TERMS.map((term, idx) => (
                                                <div
                                                    key={idx}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'flex-start',
                                                        gap: '0.65rem',
                                                        color: 'rgba(255, 255, 255, 0.78)',
                                                        fontSize: '0.86rem',
                                                        lineHeight: '1.5',
                                                    }}
                                                >
                                                    <span
                                                        style={{
                                                            flexShrink: 0,
                                                            width: '21px',
                                                            height: '21px',
                                                            borderRadius: '50%',
                                                            background: 'rgba(120, 220, 202, 0.12)',
                                                            border: '1px solid rgba(120, 220, 202, 0.35)',
                                                            color: 'var(--brand-teal)',
                                                            fontSize: '0.7rem',
                                                            fontWeight: '700',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            marginTop: '1px',
                                                        }}
                                                    >
                                                        {idx + 1}
                                                    </span>
                                                    <span>{term}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Memberships;
