import React, { useState, useEffect } from 'react';

function SalariesPage() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    employee: '',
    baseSalary: '',
    bonus: 0,
    deductions: 0,
    month: 'January 2024'
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/salaries')
      .then(res => res.json())
      .then(data => setSalaries(data.data || []))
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

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateSalary = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/salaries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        const newData = await response.json();
        // The endpoint may not populate instantly on create, but we mock/push the raw object
        // Or re-fetch so populates work properly
        setSalaries([...salaries, newData.data]);
        setShowModal(false);
        setFormData({ employee: employees.length > 0 ? employees[0]._id : '', baseSalary: '', bonus: 0, deductions: 0, month: 'January 2024' });
      } else {
        const errData = await response.json();
        alert('Failed: ' + (errData.message || 'Unknown error'));
      }
    } catch (err) {
      alert('Network Error');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Salaries Management</h1>
          <p className="text-gray-500">Track employee compensation, bonuses, and deductions.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow transition duration-200"
        >
          + Add Salary Record
        </button>
      </div>

      <div className="border border-gray-200 p-0 rounded-lg bg-white overflow-hidden shadow-sm">
        {salaries.length === 0 ? (
          <p className="text-gray-500 italic text-center py-8">No salary records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="p-4 font-semibold text-gray-600 border-r">Employee</th>
                  <th className="p-4 font-semibold text-gray-600 border-r">Month</th>
                  <th className="p-4 font-semibold text-gray-600 border-r">Base Salary</th>
                  <th className="p-4 font-semibold text-gray-600 border-r">Bonus</th>
                  <th className="p-4 font-semibold text-gray-600 border-r">Deductions</th>
                  <th className="p-4 font-bold text-gray-800">Net Total</th>
                </tr>
              </thead>
              <tbody>
                {salaries.map((s, i) => {
                  // Calculate Net. Note: employee object mapping depends on backend populate execution.
                  const net = Number(s.baseSalary) + Number(s.bonus) - Number(s.deductions);
                  let empName = s.employee?.firstName ? `${s.employee.firstName} ${s.employee.lastName}` : (employees.find(e => e._id === s.employee)?.firstName || s.employee);

                  return (
                    <tr key={s._id || i} className="border-b hover:bg-gray-50 transition">
                      <td className="p-4 border-r border-gray-200 font-medium text-gray-800">{empName}</td>
                      <td className="p-4 border-r border-gray-200 text-gray-500">{s.month}</td>
                      <td className="p-4 border-r border-gray-200 font-mono">${s.baseSalary}</td>
                      <td className="p-4 border-r border-gray-200 font-mono text-green-600">+${s.bonus}</td>
                      <td className="p-4 border-r border-gray-200 font-mono text-red-500">-${s.deductions}</td>
                      <td className="p-4 font-bold font-mono text-blue-700">${net}</td>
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
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Salary Record</h2>
            <form onSubmit={handleCreateSalary}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Employee</label>
                <select required name="employee" value={formData.employee} onChange={handleInputChange} className="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  {employees.length === 0 && <option value="">No employees available</option>}
                  {employees.map(e => <option key={e._id} value={e._id}>{e.firstName} {e.lastName}</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Month Period (e.g. October 2023)</label>
                <input required type="text" name="month" value={formData.month} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Base Salary</label>
                <input required type="number" name="baseSalary" value={formData.baseSalary} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" />
              </div>
              <div className="flex gap-4 mb-6">
                <div className="w-1/2">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Bonus (+)</label>
                  <input required type="number" name="bonus" value={formData.bonus} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" />
                </div>
                <div className="w-1/2">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Deductions (-)</label>
                  <input required type="number" name="deductions" value={formData.deductions} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3" />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 font-bold">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition">Save Salary</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalariesPage;
