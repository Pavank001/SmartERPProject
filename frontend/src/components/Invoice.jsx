import api from '../services/api';

function Invoice({ voucherId }) {
    const downloadInvoice = async () => {
        const res = await api.get(`/transactions/pdf/${voucherId}`, { responseType: 'blob' });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `Invoice_${voucherId}.pdf`);
        document.body.appendChild(link);
        link.click();
    };

    return <button onClick={downloadInvoice} className="bg-red-500 text-white p-2">Download PDF</button>;
}