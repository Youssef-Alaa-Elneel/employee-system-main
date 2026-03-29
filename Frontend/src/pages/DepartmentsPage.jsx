import React, { useState, useEffect } from 'react';

function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedDept, setSelectedDept] = useState(null);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    fetch('http://localhost:5000/api/departments')
      .then(res => res.json())
      .then(data => setDepartments(data.data || []))
      .catch(err => console.error(err));

    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data.data || []))
      .catch(err => console.error(err));
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const newData = await response.json();
        setDepartments([...departments, newData.data]);
        setShowModal(false);
        setFormData({ name: '', description: '' });
      } else {
        const errorData = await response.json();
        alert('Failed to save department: ' + (errorData.message || 'Error occurred'));
      }
    } catch (err) {
      console.error(err);
      alert('Network error communicating with the server.');
    }
  };

  const filterEmployeesByDept = (deptId) => {
    return employees.filter(emp => emp.department && emp.department._id === deptId);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Departments Management</h1>
          <p className="text-gray-500">Manage system departments and view their active employees.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow transition duration-200"
        >
           Add Department
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Departments List */}
        <div className="border border-gray-200 p-6 rounded-lg bg-gray-50 max-h-[600px] overflow-y-auto">
          <h2 className="text-xl font-bold mb-4 text-gray-700">All Departments</h2>
          {departments.length === 0 ? (
            <p className="text-gray-500 italic text-center py-4">No departments created yet.</p>
          ) : (
            <ul className="divide-y divide-gray-200">
               {departments.map((dept, index) => (
                 <li 
                    key={dept._id || index} 
                    onClick={() => setSelectedDept(dept)}
                    className={`py-4 px-4 text-left font-medium rounded-md cursor-pointer transition ${selectedDept?._id === dept._id ? 'bg-blue-100 text-blue-800 border-l-4 border-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
                 >
                   {dept.name} 
                   <span className="block text-gray-500 text-sm font-normal mt-1">{dept.description}</span>
                 </li>
               ))}
            </ul>
          )}
        </div>

        {/* Selected Department's Employees View */}
        <div className="border border-gray-200 p-6 rounded-lg bg-gray-50">
           {selectedDept ? (
             <div>
               <h2 className="text-xl font-bold mb-4 text-gray-700">Employees in {selectedDept.name}</h2>
               {filterEmployeesByDept(selectedDept._id).length === 0 ? (
                  <p className="text-gray-500 italic text-center py-4">No employees assigned to this department yet.</p>
               ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-left bg-white rounded-md overflow-hidden shadow-sm">
                      <thead className="bg-gray-100 border-b">
                        <tr>
                          <th className="p-3 font-semibold text-gray-600 border-r border-gray-200">Name</th>
                          <th className="p-3 font-semibold text-gray-600 border-r border-gray-200">Title</th>
                          <th className="p-3 font-semibold text-gray-600">Email</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filterEmployeesByDept(selectedDept._id).map(emp => (
                          <tr key={emp._id} className="border-b hover:bg-gray-50">
                            <td className="p-3 border-r border-gray-200">{emp.firstName} {emp.lastName}</td>
                            <td className="p-3 border-r border-gray-200 text-gray-600">{emp.position}</td>
                            <td className="p-3 text-gray-500 text-sm">{emp.email}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
               )}
             </div>
           ) : (
             <div className="flex items-center justify-center h-full text-center text-gray-400 p-8 border-2 border-dashed border-gray-300 rounded-lg">
               <p>Select a department from the list on the left to view its associated employees.</p>
             </div>
           )}
        </div>
      </div>

      {/* Add Department Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Department</h2>
            <form onSubmit={handleCreateDepartment}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Department Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. IT" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
                <textarea required name="description" value={formData.description} onChange={handleInputChange} className="border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24" placeholder="Brief description of the department's role"></textarea>
              </div>
              <div className="flex justify-end space-x-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-bold transition">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded shadow transition">Save Department</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepartmentsPage;
