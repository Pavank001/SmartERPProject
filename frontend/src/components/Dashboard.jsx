import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Dashboard() {
    const navigate = useNavigate();
    const [companyInfo, setCompanyInfo] = useState(null);
    const activeCompanyId = localStorage.getItem('activeCompanyId');

    useEffect(() => {
        // Enforce route security guard: Redirect back if no company context is loaded
        if (!activeCompanyId) {
            navigate('/companies');
            return;
        }

        // Fetch selected enterprise parameters from DB context
        api.get(`/companies/${activeCompanyId}`)
           .then(res => setCompanyInfo(res.data))
           .catch(err => console.error("Error loading company parameters:", err));
    }, [activeCompanyId, navigate]);

    // Binds structural keyboard-only navigation hotkeys specified in requirements document [cite: 12, 31, 277-278]
    useEffect(() => {
        const handleKeyboardShortcuts = (e) => {
            // Check for functional Hotkeys [cite: 295-300]
            if (e.key === 'F5') { e.preventDefault(); navigate('/vouchers/payment'); } // [cite: 296]
            if (e.key === 'F6') { e.preventDefault(); navigate('/vouchers/receipt'); } // [cite: 297]
            if (e.key === 'F7') { e.preventDefault(); navigate('/vouchers/journal'); } // [cite: 298]
            if (e.key === 'F8') { e.preventDefault(); navigate('/vouchers/sales'); }   // [cite: 299]
            if (e.key === 'F9') { e.preventDefault(); navigate('/vouchers/purchase'); } // [cite: 300]
            
            // Check for Alt shortcuts [cite: 290-294, 314-319]
            if (e.altKey && e.key.toLowerCase() === 'b') { e.preventDefault(); navigate('/reports/balance-sheet'); } // [cite: 314]
            if (e.altKey && e.key.toLowerCase() === 'p') { e.preventDefault(); navigate('/reports/profit-loss'); }   // [cite: 315]
            if (e.altKey && e.key.toLowerCase() === 'r') { e.preventDefault(); navigate('/reports/stock-summary'); } // [cite: 318]
            
            // Escape to switch company context [cite: 285]
            if (e.key === 'Escape') {
                e.preventDefault();
                localStorage.removeItem('activeCompanyId');
                navigate('/companies');
            }
        };

        window.addEventListener('keydown', handleKeyboardShortcuts);
        return () => window.removeEventListener('keydown', handleKeyboardShortcuts);
    }, [navigate]);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#f1f5f9', fontFamily: 'monospace' }}>
            
            {/* Left Operational Info Console Panel */}
            <div style={{ width: '320px', background: '#0f172a', color: '#94a3b8', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <div style={{ borderBottom: '1px solid #334155', paddingBottom: '1rem', marginBottom: '1rem' }}>
                        <h2 style={{ color: '#fff', fontSize: '1.2rem', margin: '0 0 0.5rem 0' }}>SmartERP Gateway</h2>
                        <span style={{ background: '#1e293b', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', color: '#38bdf8' }}>Cloud Edition</span> {/* [cite: 11, 22] */}
                    </div>
                    
                    {companyInfo ? (
                        <div style={{ background: '#1e293b', padding: '1rem', borderRadius: '6px', border: '1px solid #334155' }}>
                            <p style={{ margin: '0 0 0.5rem 0', color: '#f8fafc', fontWeight: 'bold' }}>🏢 {companyInfo.name}</p>
                            <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.8rem' }}>GSTIN: {companyInfo.gstNumber}</p>
                            <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.8rem' }}>FY: {companyInfo.financialYear || '2026-27'}</p>
                            <p style={{ margin: 0, fontSize: '0.8rem' }}>Status: Connected Live 🟢</p>
                        </div>
                    ) : (
                        <p style={{ fontSize: '0.85rem' }}>Loading active system parameters...</p>
                    )}

                    <div style={{ marginTop: '2rem', fontSize: '0.75rem', lineHeight: '1.5' }}>
                        <p style={{ color: '#cbd5e1', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>⌨️ KEYBOARD SHORTCUTS</p>
                        <div><b style={{ color: '#f59e0b' }}>F5-F9:</b> Voucher Operations [cite: 296-300]</div>
                        <div><b style={{ color: '#f59e0b' }}>ALT + B:</b> Balance Sheet [cite: 314]</div>
                        <div><b style={{ color: '#f59e0b' }}>ALT + P:</b> Profit & Loss [cite: 315]</div>
                        <div><b style={{ color: '#f59e0b' }}>ALT + R:</b> Stock Summary [cite: 318]</div>
                        <div><b style={{ color: '#f59e0b' }}>ESC:</b> Change Company [cite: 285]</div>
                    </div>
                </div>

                <button 
                    onClick={handleLogout}
                    style={{ width: '100%', padding: '0.5rem', background: '#b91c1c', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                    Shutdown System (Ctrl+Q)
                </button>
            </div>

            {/* Main Interactive ERP Sub-Module Router Hub */}
            <div style={{ flex: 1, padding: '2rem' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1e293b', margin: '0 0 2rem 0', borderBottom: '2px solid #cbd5e1', paddingBottom: '0.5rem' }}>
                    Gateway of SmartERP Dashboard
                </h1>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                    
                    {/* Masters Section [cite: 114, 123] */}
                    <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ color: '#2563eb', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginTop: 0 }}>Masters Module</h3> {/* [cite: 114, 123] */}
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
                            <li><a href="/masters/ledgers" style={{ color: '#475569', textDecoration: 'none' }}>⚙️ Ledger Accounts</a></li> {/* [cite: 124] */}
                            <li><a href="/masters/groups" style={{ color: '#475569', textDecoration: 'none' }}>⚙️ Accounting Groups</a></li> {/* [cite: 137] */}
                            <li><a href="/masters/stock-items" style={{ color: '#475569', textDecoration: 'none' }}>📦 Stock Items Entry</a></li> {/* [cite: 151] */}
                        </ul>
                    </div>

                    {/* Transactions Module [cite: 115, 168] */}
                    <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ color: '#16a34a', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginTop: 0 }}>Transactions</h3> {/* [cite: 115, 168] */}
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
                            <li><a href="/vouchers/sales" style={{ color: '#475569', textDecoration: 'none' }}>📄 Sales Bill (F8)</a></li> {/* [cite: 299] */}
                            <li><a href="/vouchers/purchase" style={{ color: '#475569', textDecoration: 'none' }}>📄 Purchase Voucher (F9)</a></li> {/* [cite: 300] */}
                            <li><a href="/vouchers/payment" style={{ color: '#475569', textDecoration: 'none' }}>💸 Payments (F5)</a></li> {/* [cite: 296] */}
                            <li><a href="/vouchers/receipt" style={{ color: '#475569', textDecoration: 'none' }}>📥 Receipts (F6)</a></li> {/* [cite: 297] */}
                        </ul>
                    </div>

                    {/* Inventory Control Section [cite: 116, 199] */}
                    <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ color: '#7c3aed', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginTop: 0 }}>Inventory</h3> {/* [cite: 116, 199] */}
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
                            <li><a href="/inventory/stock-status" style={{ color: '#475569', textDecoration: 'none' }}>📊 Available Quantity</a></li> {/* [cite: 208] */}
                            <li><a href="/inventory/transfers" style={{ color: '#475569', textDecoration: 'none' }}>🚚 Stock Transfers</a></li> {/* [cite: 204] */}
                            <li><a href="/inventory/valuation" style={{ color: '#475569', textDecoration: 'none' }}>💰 Stock Valuation</a></li> {/* [cite: 206] */}
                        </ul>
                    </div>

                    {/* Financial Reporting Module [cite: 120, 260] */}
                    <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ color: '#d97706', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', marginTop: 0 }}>Reports Engine</h3> {/* [cite: 120, 260] */}
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: '2' }}>
                            <li><a href="/reports/balance-sheet" style={{ color: '#475569', textDecoration: 'none' }}>📈 Balance Sheet</a></li> {/* [cite: 262] */}
                            <li><a href="/reports/profit-loss" style={{ color: '#475569', textDecoration: 'none' }}>📉 Profit & Loss</a></li> {/* [cite: 263] */}
                            <li><a href="/reports/gst" style={{ color: '#475569', textDecoration: 'none' }}>🏛️ GST Tax Registers</a></li> {/* [cite: 275] */}
                        </ul>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Dashboard;