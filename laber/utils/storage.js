function getLabourers() {
  const data = localStorage.getItem('labourers');
  return data ? JSON.parse(data) : [];
}

function addLabourer(labour) {
  const labourers = getLabourers();
  const newLabour = { ...labour, id: Date.now().toString() };
  labourers.push(newLabour);
  localStorage.setItem('labourers', JSON.stringify(labourers));
}

function updateLabourer(id, updatedData) {
  const labourers = getLabourers();
  const index = labourers.findIndex(l => l.id === id);
  if (index !== -1) {
    labourers[index] = { ...updatedData, id };
    localStorage.setItem('labourers', JSON.stringify(labourers));
  }
}

function deleteLabourer(id) {
  const labourers = getLabourers().filter(l => l.id !== id);
  localStorage.setItem('labourers', JSON.stringify(labourers));
}

function getAttendance() {
  const data = localStorage.getItem('attendance');
  return data ? JSON.parse(data) : {};
}

function saveAttendance(date, labourId, status) {
  const attendance = getAttendance();
  if (!attendance[date]) attendance[date] = {};
  attendance[date][labourId] = status;
  localStorage.setItem('attendance', JSON.stringify(attendance));
}

function getPayments() {
  const data = localStorage.getItem('payments');
  return data ? JSON.parse(data) : {};
}

function savePayment(labourId, amount, date) {
  const payments = getPayments();
  if (!payments[labourId]) payments[labourId] = [];
  payments[labourId].push({ amount, date, timestamp: Date.now() });
  localStorage.setItem('payments', JSON.stringify(payments));
}