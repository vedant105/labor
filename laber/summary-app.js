const ChartJS = window.Chart;

function SummaryApp() {
  const [stats, setStats] = React.useState({ totalLabourers: 0, totalEarned: 0, totalPaid: 0, totalPending: 0 });
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    calculateStats();
  }, []);

  const calculateStats = () => {
    const labourers = getLabourers();
    const payments = getPayments();
    const attendance = getAttendance();

    let totalEarned = 0, totalPaid = 0;

    labourers.forEach(labour => {
      let presentDays = 0, halfDays = 0;
      Object.values(attendance).forEach(dayAtt => {
        if (dayAtt[labour.id] === 'present') presentDays++;
        if (dayAtt[labour.id] === 'half') halfDays++;
      });

      const earned = (presentDays * parseFloat(labour.dailyWage)) + (halfDays * parseFloat(labour.dailyWage) * 0.5);
      totalEarned += earned;

      const labourPayments = payments[labour.id] || [];
      const paid = labourPayments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
      totalPaid += paid;
    });

    setStats({
      totalLabourers: labourers.length,
      totalEarned,
      totalPaid,
      totalPending: totalEarned - totalPaid
    });

    renderChart(totalPaid, totalEarned - totalPaid);
  };

  const renderChart = (paid, pending) => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    chartInstance.current = new ChartJS(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Paid', 'Pending'],
        datasets: [{
          data: [paid, pending],
          backgroundColor: ['#52b788', '#e63946']
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, position: 'bottom' }
        }
      }
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-[var(--primary-color)]">Summary Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Labourers</p>
                <p className="text-3xl font-bold text-[var(--primary-color)]">{stats.totalLabourers}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <div className="icon-users text-2xl text-blue-600"></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Earned</p>
                <p className="text-3xl font-bold text-green-600">₹{stats.totalEarned.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <div className="icon-trending-up text-2xl text-green-600"></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Paid</p>
                <p className="text-3xl font-bold text-[var(--secondary-color)]">₹{stats.totalPaid.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <div className="icon-check-circle text-2xl text-[var(--secondary-color)]"></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Pending</p>
                <p className="text-3xl font-bold text-red-600">₹{stats.totalPending.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                <div className="icon-alert-circle text-2xl text-red-600"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 text-[var(--primary-color)]">Payment Distribution</h2>
          <div className="max-w-md mx-auto">
            <canvas ref={chartRef}></canvas>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<SummaryApp />);