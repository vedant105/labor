function AddLabourApp() {
  const [labourers, setLabourers] = React.useState([]);
  const [form, setForm] = React.useState({
    name: '', mobile: '', workType: 'Farming', dailyWage: '', joiningDate: '', description: '', isTemporary: false
  });
  const [editId, setEditId] = React.useState(null);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterType, setFilterType] = React.useState('all');

  React.useEffect(() => {
    setLabourers(getLabourers());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      updateLabourer(editId, form);
    } else {
      addLabourer(form);
    }
    setForm({ name: '', mobile: '', workType: 'Farming', dailyWage: '', joiningDate: '', description: '', isTemporary: false });
    setEditId(null);
    setLabourers(getLabourers());
  };

  const handleEdit = (labour) => {
    setForm(labour);
    setEditId(labour.id);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this labour?')) {
      deleteLabourer(id);
      setLabourers(getLabourers());
    }
  };

  const filteredLabourers = labourers.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         l.workType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || 
                       (filterType === 'temporary' && l.isTemporary) ||
                       (filterType === 'permanent' && !l.isTemporary);
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-[var(--primary-color)]">Add Labour</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Name" required value={form.name} 
              onChange={(e) => setForm({...form, name: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
            <input type="tel" placeholder="Mobile Number" required value={form.mobile}
              onChange={(e) => setForm({...form, mobile: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
            <select value={form.workType} onChange={(e) => setForm({...form, workType: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]">
              <option>Farming</option>
              <option>Construction</option>
              <option>Transport</option>
              <option>Gardening</option>
              <option>Other</option>
            </select>
            <input type="number" placeholder="Daily Wage (₹)" required value={form.dailyWage}
              onChange={(e) => setForm({...form, dailyWage: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
            <input type="date" required value={form.joiningDate}
              onChange={(e) => setForm({...form, joiningDate: e.target.value})}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="isTemporary" checked={form.isTemporary}
                onChange={(e) => setForm({...form, isTemporary: e.target.checked})}
                className="w-5 h-5 text-[var(--primary-color)] border-gray-300 rounded focus:ring-[var(--primary-color)]" />
              <label htmlFor="isTemporary" className="font-medium">Temporary Labour</label>
            </div>
            <textarea placeholder="Description (optional)" value={form.description}
              onChange={(e) => setForm({...form, description: e.target.value})}
              className="md:col-span-2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)] h-20 resize-none"></textarea>
            <button type="submit" className="btn-primary md:col-span-2">{editId ? 'Update' : 'Add'} Labour</button>
          </form>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-4">
            <input type="text" placeholder="Search by name or work type..." value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[var(--primary-color)]" />
          </div>
          <div className="flex space-x-2 mb-4">
            <button onClick={() => setFilterType('all')} 
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterType === 'all' ? 'bg-[var(--primary-color)] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              All ({labourers.length})
            </button>
            <button onClick={() => setFilterType('permanent')} 
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterType === 'permanent' ? 'bg-[var(--primary-color)] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              Permanent ({labourers.filter(l => !l.isTemporary).length})
            </button>
            <button onClick={() => setFilterType('temporary')} 
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${filterType === 'temporary' ? 'bg-[var(--primary-color)] text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
              Temporary ({labourers.filter(l => l.isTemporary).length})
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--primary-color)] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Mobile</th>
                  <th className="px-4 py-3 text-left">Work Type</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Daily Wage</th>
                  <th className="px-4 py-3 text-left">Joining Date</th>
                  <th className="px-4 py-3 text-left">Description</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLabourers.map((labour, idx) => (
                  <tr key={labour.id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3">{labour.name}</td>
                    <td className="px-4 py-3">{labour.mobile}</td>
                    <td className="px-4 py-3">{labour.workType}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${labour.isTemporary ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}`}>
                        {labour.isTemporary ? 'Temporary' : 'Permanent'}
                      </span>
                    </td>
                    <td className="px-4 py-3">₹{labour.dailyWage}</td>
                    <td className="px-4 py-3">{labour.joiningDate}</td>
                    <td className="px-4 py-3 max-w-xs truncate">{labour.description || '-'}</td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => handleEdit(labour)} className="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                      <button onClick={() => handleDelete(labour.id)} className="text-red-600 hover:text-red-800">Delete</button>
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
root.render(<AddLabourApp />);