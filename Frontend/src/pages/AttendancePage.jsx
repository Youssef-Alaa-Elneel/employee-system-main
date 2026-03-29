import React, { useState, useEffect } from 'react';

function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedEmpId, setSelectedEmpId] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/attendance')
      .then(res => res.json())
      .then(data => setRecords(data.data || []))
      .catch(err => console.error(err));

    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => {
        const emps = data.data || [];
        setEmployees(emps);
        if (emps.length > 0) setSelectedEmpId(emps[0]._id);
      })
      .catch(err => console.error(err));
  }, []);

  const handleAttendance = async (type) => { // 'checkin' or 'checkout'
    try {
      const response = await fetch(`http://localhost:5000/api/attendance/${type}`, {
        method: type === 'checkin' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId: selectedEmpId })
      });
      
      const data = await response.json();
      if (response.ok) {
        alert(type === 'checkin' ? 'Check-in successful.' : 'Check-out successful.');
        // Refresh full record list to populate newly updated logs cleanly (or manually mutate local array)
        fetch('http://localhost:5000/api/attendance')
          .then(res => res.json())
          .then(data => setRecords(data.data || []));
      } else {
        alert('Action Failed: ' + (data.message || 'Error occurred.'));
      }
    } catch (err) { alert('Network error'); }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Attendance Log</h1>
          <p className="text-gray-500">Monitor daily check-in and check-out logs of all staff.</p>
        </div>
      </div>

      <div className="border border-gray-200 p-6 rounded-lg bg-gray-50 mb-8 flex items-end gap-6 shadow-sm">
        <div className="flex-1 max-w-sm">
          <label className="block text-gray-700 text-sm font-bold mb-2">Select Employee</label>
          <select value={selectedEmpId} onChange={(e) => setSelectedEmpId(e.target.value)} className="border border-gray-300 rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            {employees.length === 0 && <option value="">No employees found</option>}
            {employees.map(e => <option key={e._id} value={e._id}>{e.firstName} {e.lastName}</option>)}
          </select>
        </div>
        <button 
          onClick={() => handleAttendance('checkin')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-[42px] px-8 rounded shadow transition"
        >
          Submit Check-In
        </button>
        <button 
          onClick={() => handleAttendance('checkout')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-[42px] px-8 rounded shadow transition"
        >
          Submit Check-Out
        </button>
      </div>

      <div className="border border-gray-200 p-0 rounded-lg bg-white overflow-hidden shadow-sm">
        {records.length === 0 ? (
          <p className="text-gray-500 italic text-center py-8">No attendance records logged today.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                   <th className="p-4 font-semibold text-gray-600 border-r">Employee</th>
                   <th className="p-4 font-semibold text-gray-600 border-r">Date</th>
                   <th className="p-4 font-semibold text-gray-600 border-r text-green-700">Check-In Time</th>
                   <th className="p-4 font-semibold text-gray-600 text-red-700">Check-Out Time</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => {
                   let empName = r.employee?.firstName ? `${r.employee.firstName} ${r.employee.lastName}` : (employees.find(e => e._id === r.employee)?.firstName || r.employee);
                   const checkInDisplay = r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : 'N/A';
                   const checkOutDisplay = r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : 'Pending...';
                   return (
                     <tr key={r._id || i} className="border-b hover:bg-gray-50 transition">
                       <td className="p-4 font-medium text-gray-800 border-r">{empName}</td>
                       <td className="p-4 text-gray-600 border-r">{r.date}</td>
                       <td className="p-4 font-mono text-green-600 border-r bg-green-50 bg-opacity-30">{checkInDisplay}</td>
                       <td className="p-4 font-mono text-red-600 bg-red-50 bg-opacity-30">{checkOutDisplay}</td>
                     </tr>
                   )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AttendancePage;
