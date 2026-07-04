import { useState } from 'react';
import api from '../services/api';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const SalesForm = () => {
  const { selectedCompany } = useContext(AuthContext);
  const [amount, setAmount] = useState(0);
  const [itemId, setItemId] = useState('');
  const [qty, setQty] = useState(1);

  const handleSale = async (e) => {
    e.preventDefault();
    const voucherData = {
      type: 'SALES',
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      company: { id: selectedCompany.id }
    };
    
    // Backend expects itemId and qty as Request Params according to TransactionController
    await api.post('/transactions/sales', voucherData, {
      params: { itemId, qty }
    });
    alert('Sales Voucher Created!');
  };

  return (
    <form onSubmit={handleSale}>
      <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" />
      <input value={itemId} onChange={e => setItemId(e.target.value)} placeholder="Stock Item ID" />
      <input type="number" value={qty} onChange={e => setQty(e.target.value)} placeholder="Quantity" />
      <button type="submit">Process Sale</button>
    </form>
  );
};

export default SalesForm;