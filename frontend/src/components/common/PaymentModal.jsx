import { useState } from 'react';
import { X, CreditCard, CheckCircle } from 'lucide-react';

const PaymentModal = ({ plan, onClose, onSuccess }) => {
    const [step, setStep] = useState('method'); // method, card, upi, processing, success
    const [loading, setLoading] = useState(false);

    // Card State
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });

    const processPayment = () => {
        setStep('processing');
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep('success');
        }, 2000);
    };

    const handlePayment = (method) => {
        if (method === 'upi') {
            setStep('upi');
            return;
        }
        if (method === 'card') {
            setStep('card');
            return;
        }
        processPayment();
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000
        }} onClick={onClose}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '24px',
                padding: '32px',
                width: '100%',
                maxWidth: '400px',
                position: 'relative',
                animation: 'slideUp 0.3s ease-out'
            }} onClick={e => e.stopPropagation()}>

                {step !== 'success' && (
                    <button
                        onClick={onClose}
                        style={{ position: 'absolute', top: '24px', right: '24px', color: 'var(--text-light)' }}
                    >
                        <X size={24} />
                    </button>
                )}

                {step === 'method' && (
                    <>
                        <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Checkout</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                            {plan.title} <span style={{ fontWeight: '700', color: 'var(--primary)' }}>$29.99</span>
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                            <button
                                onClick={() => handlePayment('card')}
                                className="card"
                                style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', border: '1px solid var(--primary)' }}
                            >
                                <CreditCard size={24} color="var(--primary)" />
                                <div style={{ textAlign: 'left' }}>
                                    <span style={{ fontWeight: '700', display: 'block' }}>Credit / Debit Card</span>
                                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Visa, Classic, Amex</span>
                                </div>
                            </button>
                            <button
                                onClick={() => handlePayment('upi')}
                                className="card"
                                style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
                            >
                                <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: 'orange' }}></div>
                                <div style={{ textAlign: 'left' }}>
                                    <span style={{ fontWeight: '700', display: 'block' }}>UPI (Unified Payments)</span>
                                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Google Pay, PhonePe</span>
                                </div>
                            </button>
                        </div>

                        <div style={{ fontSize: '12px', color: 'var(--text-light)', textAlign: 'center' }}>
                            Secure 256-bit SSL Encrypted Payment
                        </div>
                    </>
                )}

                {step === 'card' && (
                    <div>
                        <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <CreditCard size={24} /> Enter Card Details
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                            <div>
                                <label className="label">Card Number</label>
                                <input
                                    className="input-field"
                                    placeholder="0000 0000 0000 0000"
                                    value={cardDetails.number}
                                    onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })}
                                    maxLength={19}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '16px' }}>
                                <div style={{ flex: 1 }}>
                                    <label className="label">Expiry</label>
                                    <input
                                        className="input-field"
                                        placeholder="MM/YY"
                                        value={cardDetails.expiry}
                                        onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                                        maxLength={5}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label className="label">CVV</label>
                                    <input
                                        className="input-field"
                                        placeholder="123"
                                        type="password"
                                        value={cardDetails.cvv}
                                        onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                                        maxLength={3}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">Cardholder Name</label>
                                <input
                                    className="input-field"
                                    placeholder="John Doe"
                                    value={cardDetails.name}
                                    onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })}
                                />
                            </div>
                        </div>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => {
                                if (cardDetails.number && cardDetails.cvv) processPayment();
                                else alert('Please fill in card details');
                            }}
                        >
                            Pay $29.99
                        </button>
                    </div>
                )}

                {step === 'upi' && (
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '16px' }}>Scan to Pay</h3>
                        <div style={{
                            background: '#f8f9fa',
                            padding: '16px',
                            borderRadius: '16px',
                            display: 'inline-block',
                            marginBottom: '24px'
                        }}>
                            <img
                                src="/upi-qr.png"
                                alt="UPI QR Code"
                                style={{ width: '200px', height: '200px', objectFit: 'contain' }}
                            />
                        </div>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                            Scan with any UPI app to pay <strong>$29.99</strong>
                        </p>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={processPayment}
                        >
                            I Have Paid
                        </button>
                    </div>
                )}

                {step === 'processing' && (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <div className="spinner" style={{
                            width: '40px', height: '40px', border: '4px solid #eee',
                            borderTop: '4px solid var(--primary)', borderRadius: '50%', margin: '0 auto 24px auto',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Verifying Payment...</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Please do not close this window.</p>
                        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                    </div>
                )}

                {step === 'success' && (
                    <div style={{ textAlign: 'center', padding: '20px 0' }}>
                        <CheckCircle size={64} color="#4CAF50" style={{ margin: '0 auto 24px auto' }} />
                        <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Payment Successful!</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
                            You have successfully subscribed to the <strong>{plan.title}</strong> plan.
                        </p>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => { onClose(); if (onSuccess) onSuccess(); }}
                        >
                            Go to Dashboard
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PaymentModal;
