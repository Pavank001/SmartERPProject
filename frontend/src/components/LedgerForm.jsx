import { useState } from 'react';
import api from '../services/api';

function LedgerForm() {
    const [name, setName] = useState('');

    const saveLedger = async () => {
        const companyId = localStorage.getItem('activeCompanyId');
        await api.post('/ledgers', { name, companyId });
        alert('Ledger Created!');
    };

    return (
        <div className="p-4">
            <input className="border p-2" onChange={(e) => setName(e.target.value)} placeholder="Ledger Name" />
            <button onClick={saveLedger} className="ml-2 p-2 bg-black text-white">Create Ledger</button>
        </div>
    );
}
export default LedgerForm;