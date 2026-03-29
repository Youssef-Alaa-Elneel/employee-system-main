import React, { useState, useEffect } from 'react';

function HrProcessPage() {
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    employee: '',
    reason: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/leaves')
      .then(res => res.json())
      .then(data => setLeaves(data.data || []))
      .catch(err => console.error(err));

    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => {
        const emps = data.data || [];
        setEmployees(emps);
        if (emps.length > 0) setFormData(f => ({ ...f, employee: emps[0]._id }));
      })
      .catch(err => console.error(err));
  }, []);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCreateLeave = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        const newData = await response.json();
        setLeaves([...leaves, newData.data]);
        setShowModal(false);
      } else {
        const errorData = await response.json();
        alert('Failed: ' + (errorData.message || 'Error occurred'));
      }
    } catch (err) { alert('Network error'); }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/leaves/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        // Update local object to reflect new status instantly
        setLeaves(leaves.map(l => l._id === id ? { ...l, status: newStatus } : l));
      } else {
         alert("Could not update status.");
      }
    } catch(err) { alert("Network error"); }
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">HR Processes & Leave Requests</h1>
          <p className="text-gray-500">Track and manage employee vacation and leave requests.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow transition duration-200"
        >
          + File Leave Request
        </button>
      </div>

      <div className="border border-gray-200 p-0 rounded-lg bg-white overflow-hidden shadow-sm">
        {leaves.length === 0 ? (
          <p className="text-gray-500 italic text-center py-8">No leave requests logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                   <th className="p-4 font-semibold text-gray-600">Employee</th>
                   <th className="p-4 font-semibold text-gray-600">Reason</th>
                   <th className="p-4 font-semibold text-gray-600">Start Date</th>
                   <th className="p-4 font-semibold text-gray-600">End Date</th>
                   <th className="p-4 font-semibold text-gray-600">Status & Actions</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((l, i) => {
                   let empName = l.employee?.firstName ? `${l.employee.firstName} ${l.employee.lastName}` : (employees.find(e => e._id === l.employee)?.firstName || l.employee);
                   const statusColor = l.status === 'Approved' ? 'bg-green-100 text-green-800 border-green-300' 
                                      : l.status === 'Rejected' ? 'bg-red-100 text-red-800 border-red-300' 
                                      : 'bg-yellow-100 text-yellow-800 border-yellow-300';
                   return (
                     <tr key={l._id || i} className="border-b hover:bg-gray-50 transition">
                       <td className="p-4 font-medium text-gray-800">{empName}</td>
                       <td className="p-4 text-gray-600">{l.reason}</td>
                       <td className="p-4 text-gray-500">{new Date(l.startDate).toLocaleDateString()}</td>
                       <td className="p-4 text-gray-500">{new Date(l.endDate).toLocaleDateString()}</td>
                       <td className="p-4 flex items-center gap-3">
                         <span className={`px-3 py-1 text-xs font-bold rounded-full border ${statusColor}`}>
                           {l.status || 'Pending'}
                         </span>
                         {(!l.status || l.status === 'Pending') && (
                           <div className="flex gap-2 ml-auto">
                              <button onClick={() => handleStatusChange(l._id, 'Approved')} className="text-white bg-green-500 hover:bg-green-600 px-2 py-1 rounded text-xs transition">Approve</button>
                              <button onClick={() => handleStatusChange(l._id, 'Rejected')} className="text-white bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-xs transition">Reject</button>
                           </div>
                         )}
                       </td>
                     </tr>
                   )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">File Leave Request</h2>
            <form onSubmit={handleCreateLeave}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Employee</label>
                <select required name="employee" value={formData.employee} onChange={handleInputChange} className="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  {employees.length === 0 && <option value="">No employees available</option>}
                  {employees.map(e => <option key={e._id} value={e._id}>{e.firstName} {e.lastName}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Leave Reason</label>
                <input required type="text" name="reason" value={formData.reason} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" placeholder="e.g. Vacation, Medical" />
              </div>
              <div className="flex gap-4 mb-6">
                <div className="w-1/2">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Start Date</label>
                  <input required type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" />
                </div>
                <div className="w-1/2">
                  <label className="block text-gray-700 text-sm font-bold mb-2">End Date</label>
                  <input required type="date" name="endDate" value={formData.endDate} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 font-bold">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default HrProcessPage;
