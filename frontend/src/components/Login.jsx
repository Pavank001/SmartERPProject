import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  
  // Real-time password validation tracking
  const [passwordValidations, setPasswordValidations] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false
  });

  const navigate = useNavigate();

  // Handle password pattern checks dynamically on change
  useEffect(() => {
    if (!isRegistering) return;
    setPasswordValidations({
      length: password.length >= 4 && password.length <= 20,
      upper: /[A-Z]/.test(password),
      lower: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[@$!%*?&]/.test(password)
    });
  }, [password, isRegistering]);

  const showStatus = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 6000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});
    try {
      // Maps to your flexible login implementation criteria
      const response = await api.post('/auth/login', { 
        usernameOrEmail: usernameOrEmail, 
        password: password 
      });
      
      // Handle response structure from your AuthResponseDto structure
      const token = response.data.token || response.data;
      localStorage.setItem('token', token);
      
      showStatus('success', '✨ Login Successful! Accessing your corporate dashboard...');
      setTimeout(() => navigate('/companies'), 1500);
    } catch (error) {
      const errorMsg = error.response?.data || 'Login Failed: Check your credentials';
      showStatus('error', typeof errorMsg === 'string' ? errorMsg : 'Invalid Login Credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    
    const allValid = Object.values(passwordValidations).every(Boolean);
    if (!allValid) {
      showStatus('error', '⚠️ Please meet all secure password criteria before registering.');
      return;
    }
  
    if (password !== confirmPassword) {
      showStatus('error', '❌ Passwords do not match!');
      return;
    }
  
    setLoading(true);
    try {
      // 1. Send registration request
      const response = await api.post('/auth/register', { name, email: usernameOrEmail, password });
      
      // 2. Extract and store the auto-login token
      const token = response.data.token || response.data;
      localStorage.setItem('token', token);
      
      showStatus('success', '🎉 Account created! Redirecting to your dashboard...');
      
      // 3. Instant redirect to the dashboard view
      setTimeout(() => {
        navigate('/companies'); // Redirects straight to company selection/dashboard
        clearForm();
      }, 1500);
  
    } catch (error) {
      if (error.response?.data && typeof error.response.data === 'object') {
        setFieldErrors(error.response.data);
        showStatus('error', 'Fix validation errors to continue.');
      } else {
        showStatus('error', 'Registration Failed: ' + (error.response?.data || 'Server Error'));
      }
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setUsernameOrEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setFieldErrors({});
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    clearForm();
    setMessage({ type: '', text: '' });
  };

  return (
    <div className="login-container">
      <div className="glow-wrapper">
        <form onSubmit={isRegistering ? handleRegister : handleLogin} className="login-card">
          <h2 className="title">{isRegistering ? 'Create Account' : 'SmartERP'}</h2>
          <p className="subtitle">
            {isRegistering ? 'Get started with your corporate dashboard' : 'Welcome back, please login to your account'}
          </p>

          {message.text && (
            <div className={`status-message ${message.type}`}>
              {message.text}
            </div>
          )}
          
          {isRegistering && (
            <div className="input-group">
              <input
                type="text"
                value={name}
                className={fieldErrors.name ? 'input-error' : ''}
                placeholder="Full Name"
                onChange={(e) => setName(e.target.value)}
                required
              />
              {fieldErrors.name && <span className="error-text">⚠️ {fieldErrors.name}</span>}
            </div>
          )}
          
          <div className="input-group">
            <input
              type={isRegistering ? "email" : "text"}
              value={usernameOrEmail}
              className={fieldErrors.email ? 'input-error' : ''}
              placeholder={isRegistering ? "Email Address" : "Username or Email Address"}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              required
            />
            {fieldErrors.email && <span className="error-text">⚠️ {fieldErrors.email}</span>}
          </div>
          
          <div className="input-group">
            <input
              type="password"
              value={password}
              className={fieldErrors.password ? 'input-error' : ''}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {fieldErrors.password && <span className="error-text">⚠️ {fieldErrors.password}</span>}
          </div>

          {/* Real-time Validation Guidelines Indicator Panel */}
          {isRegistering && password.length > 0 && (
            <div className="password-checklist">
              <p className="checklist-title">Password Requirements:</p>
              <ul>
                <li className={passwordValidations.length ? 'valid' : 'invalid'}>
                  {passwordValidations.length ? '✓' : '✗'} 4-20 Characters Long (Target: 8-9)
                </li>
                <li className={passwordValidations.upper ? 'valid' : 'invalid'}>
                  {passwordValidations.upper ? '✓' : '✗'} Contains Uppercase Letter
                </li>
                <li className={passwordValidations.lower ? 'valid' : 'invalid'}>
                  {passwordValidations.lower ? '✓' : '✗'} Contains Lowercase Letter
                </li>
                <li className={passwordValidations.number ? 'valid' : 'invalid'}>
                  {passwordValidations.number ? '✓' : '✗'} Contains at least one Number
                </li>
                <li className={passwordValidations.special ? 'valid' : 'invalid'}>
                  {passwordValidations.special ? '✓' : '✗'} Contains Special Character (@$!%*?&)
                </li>
              </ul>
            </div>
          )}
          
          {isRegistering && (
            <div className="input-group">
              <input
                type="password"
                value={confirmPassword}
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              {password !== confirmPassword && confirmPassword.length > 0 && (
                <span className="error-text">❌ Passwords do not match</span>
              )}
            </div>
          )}
          
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? <span className="spinner"></span> : (isRegistering ? 'Create Account' : 'Sign In')}
          </button>
        </form>
        
        <div className="toggle-mode">
          <span onClick={toggleMode} style={{ cursor: 'pointer', color: '#3b82f6', textDecoration: 'underline' }}>
            {isRegistering 
              ? 'Already have an account? Login' 
              : "Don't have an account? Register"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;