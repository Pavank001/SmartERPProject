import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function CompanySelector() {
    const [companies, setCompanies] = useState([]);
    const [newCompany, setNewCompany] = useState({ name: '', gstNumber: '', state: '', financialYear: '2026-2027' }); // [cite: 104-106]
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Fetch registered businesses from the database
    const fetchCompanies = () => {
        api.get('/companies')
           .then(res => {
               console.log("Data from Backend:", res.data);
               setCompanies(Array.isArray(res.data) ? res.data : []);
           })
           .catch(err => console.error("API Error fetching companies:", err));
    };

    useEffect(() => {
        fetchCompanies();
    }, []);

    // Resolves white screen crash by adding the missing selector logic
    const handleSelectCompany = (companyId) => {
        localStorage.setItem('activeCompanyId', companyId);
        navigate('/dashboard'); // Routes directly to the gateway dashboard
    };

    // Handles user creation of up to 5 individual company profiles [cite: 96]
    const handleCreateCompany = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/companies', newCompany);
            setNewCompany({ name: '', gstNumber: '', state: '', financialYear: '2026-2027' });
            setShowCreateForm(false);
            fetchCompanies(); // Refresh list automatically
        } catch (err) {
            console.error("Failed to create company", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ color: '#1e293b', margin: 0 }}>Available Companies</h2>
                <button 
                    onClick={() => setShowCreateForm(!showCreateForm)}
                    style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    {showCreateForm ? 'Cancel' : '＋ Create Company'}
                </button>
            </div>

            {/* Create Company Overlay Panel  */}
            {showCreateForm && (
                <form onSubmit={handleCreateCompany} style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '2rem' }}>
                    <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Company Details</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <input 
                            type="text" placeholder="Company Name" required 
                            value={newCompany.name} onChange={e => setNewCompany({...newCompany, name: e.target.value})}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                        />
                        <input 
                            type="text" placeholder="GST Number" required 
                            value={newCompany.gstNumber} onChange={e => setNewCompany({...newCompany, gstNumber: e.target.value})}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                        />
                        <input 
                            type="text" placeholder="State" required 
                            value={newCompany.state} onChange={e => setNewCompany({...newCompany, state: e.target.value})}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                        />
                        <input 
                            type="text" placeholder="Financial Year (e.g. 2026)" required 
                            value={newCompany.financialYear} onChange={e => setNewCompany({...newCompany, financialYear: e.target.value})}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                        />
                    </div>
                    <button type="submit" disabled={loading} style={{ padding: '0.5rem 1rem', background: '#16a34a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        {loading ? 'Saving...' : 'Save Business'}
                    </button>
                </form>
            )}

            {/* Display Available Entities */}
            {companies.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: '8px', border: '1px dashed #cbd5e1' }}>
                    <p style={{ color: '#64748b' }}>No companies found. Create a company profile to open your ERP system backend modules.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {companies.map(c => (
                        <div key={c.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <h4 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontSize: '1.25rem' }}>{c.name}</h4>
                            <p style={{ margin: '0 0 1rem 0', color: '#64748b', fontSize: '0.9rem' }}>GSTIN: <span style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{c.gstNumber}</span></p>
                            <button 
                                onClick={() => handleSelectCompany(c.id)}
                                style={{ width: '100%', padding: '0.5rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: '600', cursor: 'pointer' }}
                            >
                                Open Gateway
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CompanySelector;