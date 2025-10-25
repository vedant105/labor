function PaymentApp() {
  const [labourers, setLabourers] = React.useState([]);
  const [payments, setPayments] = React.useState({});
  const [selectedLabour, setSelectedLabour] = React.useState(null);
  const [paymentAmount, setPaymentAmount] = React.useState('');
  const [paymentDate, setPaymentDate] = React.useState(new Date().toISOString().split('T')[0]);

  React.useEffect(() => {
    setLabourers(getLabourers());
    setPayments(getPayments());
  }, []);

  const calculateEarnings = (labourId) => {
    const labour = labourers.find(l => l.id === labourId);
    if (!labour) return { totalDays: 0, presentDays: 0, halfDays: 0, totalEarned: 0, totalPaid: 0 };

    const attendance = getAttendance();
    let presentDays = 0, halfDays = 0;

    Object.values(attendance).forEach(dayAttendance => {
      if (dayAttendance[labourId] === 'present') presentDays++;
      if (dayAttendance[labourId] === 'half') halfDays++;
    });

    const totalEarned = (presentDays * parseFloat(labour.dailyWage)) + (halfDays * parseFloat(labour.dailyWage) * 0.5);
    const labourPayments = payments[labourId] || [];
    const totalPaid = labourPayments.reduce((sum, p) => sum + parseFloat(p.amount), 0);

    return { totalDays: presentDays + halfDays, presentDays, halfDays, totalEarned, totalPaid, pending: totalEarned - totalPaid };
  };

  const handlePayment = () => {
    if (!selectedLabour || !paymentAmount) return;
    savePayment(selectedLabour.id, paymentAmount, paymentDate);
    setPayments(getPayments());
    setSelectedLabour(null);
    setPaymentAmount('');
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-[var(--primary-color)]">Payment Records</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-[var(--primary-color)]">Make Payment</h2>
            <select onChange={(e) => setSelectedLabour(labourers.find(l => l.id === e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:border-[var(--primary-color)]">
              <option value="">Select Labour</option>
              {labourers.map(labour => (
                <option key={labour.id} value={labour.id}>{labour.name} - {labour.workType}</option>
              ))}
            </select>
            {selectedLabour && (
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Pending Amount</p>
                  <p className="text-2xl font-bold text-red-600">₹{calculateEarnings(selectedLabour.id).pending.toFixed(2)}</p>
                </div>
                <input type="number" placeholder="Payment Amount" value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
                <input type="date" value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
                <button onClick={handlePayment} className="btn-primary w-full">Pay Now</button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4 text-[var(--primary-color)]">Payment Summary</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {labourers.map(labour => {
                const earnings = calculateEarnings(labour.id);
                return (
                  <div key={labour.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-bold">{labour.name}</h3>
                    <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                      <div><span className="text-gray-600">Total Days:</span> {earnings.totalDays}</div>
                      <div><span className="text-gray-600">Earned:</span> ₹{earnings.totalEarned.toFixed(2)}</div>
                      <div><span className="text-gray-600">Paid:</span> ₹{earnings.totalPaid.toFixed(2)}</div>
                      <div className="col-span-2"><span className="text-gray-600">Pending:</span> <span className="font-bold text-red-600">₹{earnings.pending.toFixed(2)}</span></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PaymentApp />);