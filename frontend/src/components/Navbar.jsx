import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Track company context to enable/disable module pathways
  const [hasCompany, setHasCompany] = useState(!!localStorage.getItem('activeCompanyId'));

  // Listen to route changes to re-evaluate active session state
  useEffect(() => {
    setHasCompany(!!localStorage.getItem('activeCompanyId'));
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    setIsMenuOpen(false);
    navigate('/login');
  };

  // Guard routing utility to protect contextual sub-modules
  const handleProtectedNavigation = (e, path) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    if (!localStorage.getItem('activeCompanyId')) {
      alert("⚠️ No active company context detected. Please select or register a business entity first.");
      navigate('/companies');
    } else {
      navigate(path);
    }
  };

  return (
    <nav className="modern-navbar" style={{ background: '#0f172a', padding: '1rem', color: '#fff' }}>
      <div className="navbar-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Core Brand Target */}
        <NavLink className="navbar-brand" to={hasCompany ? "/dashboard" : "/companies"} onClick={() => setIsMenuOpen(false)} style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.4rem' }}>
          <span className="brand-text">SmartERP</span>
        </NavLink>
        
        {/* Mobile Toggle Trigger */}
        <button 
          className={`navbar-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Navigation"
          style={{ display: 'none', background: 'none', border: 'none', color: '#fff' }} // Hidden by default, enable via CSS media query if needed
        >
          <span className="toggle-line"></span>
        </button>

        {/* Global Nav Menu Tray */}
        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <ul className="nav-list" style={{ display: 'flex', listStyle: 'none', gap: '1.5rem', margin: 0, padding: 0 }}>
            
            {/* Contextual Dashboard Path */}
            <li className="nav-item">
              <a 
                href="/dashboard"
                className={`nav-link ${location.pathname === '/dashboard' ? 'active-link' : ''}`}
                onClick={(e) => handleProtectedNavigation(e, '/dashboard')}
                style={{ color: '#94a3b8', textDecoration: 'none' }}
              >
                Gateway Dashboard
              </a>
            </li>

            {/* Corporate Profile Switcher */}
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`} 
                to="/companies"
                onClick={() => setIsMenuOpen(false)}
                style={{ color: '#94a3b8', textDecoration: 'none' }}
              >
                Companies Selection [cite: 94]
              </NavLink>
            </li>

            {/* Masters Dropdown Branch [cite: 114, 123] */}
            <li className="nav-item dropdown-parent" style={{ position: 'relative' }}>
              <span style={{ color: '#94a3b8', cursor: 'pointer' }}>Masters ▾</span>
              <ul className="dropdown-menu" style={{ display: 'none', position: 'absolute', top: '100%', left: 0, background: '#1e293b', listStyle: 'none', padding: '0.5rem', borderRadius: '4px', minWidth: '160px', zIndex: 10 }}>
                <li><a href="/masters/ledgers" onClick={(e) => handleProtectedNavigation(e, '/masters/ledgers')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Ledger Management [cite: 124]</a></li>
                <li><a href="/masters/groups" onClick={(e) => handleProtectedNavigation(e, '/masters/groups')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Group Management [cite: 137]</a></li>
                <li><a href="/masters/stock-items" onClick={(e) => handleProtectedNavigation(e, '/masters/stock-items')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Stock Items [cite: 151]</a></li>
              </ul>
            </li>

            {/* Transactions Dropdown Branch [cite: 115, 168] */}
            <li className="nav-item dropdown-parent" style={{ position: 'relative' }}>
              <span style={{ color: '#94a3b8', cursor: 'pointer' }}>Transactions ▾</span>
              <ul className="dropdown-menu" style={{ display: 'none', position: 'absolute', top: '100%', left: 0, background: '#1e293b', listStyle: 'none', padding: '0.5rem', borderRadius: '4px', minWidth: '160px', zIndex: 10 }}>
                <li><a href="/vouchers/sales" onClick={(e) => handleProtectedNavigation(e, '/vouchers/sales')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Sales Voucher (F8) [cite: 299]</a></li>
                <li><a href="/vouchers/purchase" onClick={(e) => handleProtectedNavigation(e, '/vouchers/purchase')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Purchase Voucher (F9) [cite: 300]</a></li>
                <li><a href="/vouchers/payment" onClick={(e) => handleProtectedNavigation(e, '/vouchers/payment')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Payment Voucher (F5) [cite: 296]</a></li>
                <li><a href="/vouchers/receipt" onClick={(e) => handleProtectedNavigation(e, '/vouchers/receipt')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Receipt Voucher (F6) [cite: 297]</a></li>
              </ul>
            </li>

            {/* Financial Reporting Dropdown Branch [cite: 120, 260] */}
            <li className="nav-item dropdown-parent" style={{ position: 'relative' }}>
              <span style={{ color: '#94a3b8', cursor: 'pointer' }}>Reports ▾</span>
              <ul className="dropdown-menu" style={{ display: 'none', position: 'absolute', top: '100%', left: 0, background: '#1e293b', listStyle: 'none', padding: '0.5rem', borderRadius: '4px', minWidth: '180px', zIndex: 10 }}>
                <li><a href="/reports/balance-sheet" onClick={(e) => handleProtectedNavigation(e, '/reports/balance-sheet')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Balance Sheet (Alt+B) [cite: 314]</a></li>
                <li><a href="/reports/profit-loss" onClick={(e) => handleProtectedNavigation(e, '/reports/profit-loss')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Profit & Loss (Alt+P) [cite: 315]</a></li>
                <li><a href="/reports/stock-summary" onClick={(e) => handleProtectedNavigation(e, '/reports/stock-summary')} style={{ color: '#cbd5e1', display: 'block', padding: '0.25rem 0.5rem', textDecoration: 'none' }}>Stock Summary (Alt+R) [cite: 318]</a></li>
              </ul>
            </li>
          </ul>

          {/* Secure Logout Interface Action */}
          <div className="nav-actions">
            <button 
              className="logout-btn" 
              onClick={handleLogout} 
              style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;