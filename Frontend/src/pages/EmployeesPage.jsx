import React, { useState, useEffect } from 'react';

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    position: ''
  });

  useEffect(() => {
    // 1. Fetch backend employees and safely extract 'data.data' array
    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => {
        setEmployees(data.data || []);
      })
      .catch(err => {
        console.error("Error fetching employees:", err);
      });

    // 2. Fetch departments to populate the dropdown selection correctly using ObjectIds
    fetch('http://localhost:5000/api/departments')
      .then(res => res.json())
      .then(data => {
        const fetchedDepts = data.data || [];
        setDepartments(fetchedDepts);
        // Default the form department select to the first department's actual ObjectId ID
        if (fetchedDepts.length > 0) {
          setFormData(f => ({ ...f, department: fetchedDepts[0]._id }));
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Body uniquely matches backend: {firstName, lastName, email, position, department}
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const newData = await response.json();
        // Immediately add the new employee to local state seamlessly
        setEmployees([...employees, newData.data]);

        setShowModal(false);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          department: departments.length > 0 ? departments[0]._id : '',
          position: ''
        });
      } else {
        const errorData = await response.json();
        alert('Failed to save employee: ' + (errorData.message || 'Error occurred'));
      }
    } catch (err) {
      console.error(err);
      alert('Network error communicating with the server.');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Employees Management</h1>
          <p className="text-gray-500">Manage all active employees in the system.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow transition duration-200"
        >
          + Add Employee
        </button>
      </div>

      <div className="border border-gray-200 p-8 rounded-lg bg-gray-50">
        {employees.length === 0 ? (
          <p className="text-gray-500 italic text-lg text-center">No employees fetched yet.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {employees.map((emp, index) => (
              <li key={emp._id || index} className="py-4 text-left font-medium text-gray-700 flex flex-col">
                <span>{emp.firstName} {emp.lastName}</span>
                <span className="text-sm font-normal text-gray-400">{emp.position} - {emp.email}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Add Employee Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Employee</h2>
            <form onSubmit={handleCreateEmployee}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">First Name</label>
                <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Last Name</label>
                <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Department</label>
                <select name="department" value={formData.department} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  {departments.length === 0 && <option value="">No departments available</option>}
                  {departments.map((dept) => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">Position / Job Title</label>
                <input required type="text" name="position" value={formData.position} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="flex justify-end space-x-4 mt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-bold transition">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition">Save Employee</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeesPage;
