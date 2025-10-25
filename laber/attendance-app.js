function AttendanceApp() {
  const [labourers, setLabourers] = React.useState([]);
  const [selectedDate, setSelectedDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = React.useState({});

  React.useEffect(() => {
    setLabourers(getLabourers());
    const att = getAttendance();
    setAttendance(att[selectedDate] || {});
  }, [selectedDate]);

  const markAttendance = (labourId, status) => {
    saveAttendance(selectedDate, labourId, status);
    setAttendance({...attendance, [labourId]: status});
  };

  const getStatusColor = (status) => {
    if (status === 'present') return 'bg-green-100 text-green-800';
    if (status === 'absent') return 'bg-red-100 text-red-800';
    if (status === 'half') return 'bg-yellow-100 text-yellow-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-[var(--primary-color)]">Attendance Tracker</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <label className="block mb-2 font-semibold">Select Date:</label>
          <input type="date" value={selectedDate} 
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--primary-color)] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Work Type</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Mark Attendance</th>
                </tr>
              </thead>
              <tbody>
                {labourers.map((labour, idx) => (
                  <tr key={labour.id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3">{labour.name}</td>
                    <td className="px-4 py-3">{labour.workType}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(attendance[labour.id])}`}>
                        {attendance[labour.id] ? attendance[labour.id].toUpperCase() : 'NOT MARKED'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center space-x-2">
                      <button onClick={() => markAttendance(labour.id, 'present')} 
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Present</button>
                      <button onClick={() => markAttendance(labour.id, 'absent')} 
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Absent</button>
                      <button onClick={() => markAttendance(labour.id, 'half')} 
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Half Day</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AttendanceApp />);