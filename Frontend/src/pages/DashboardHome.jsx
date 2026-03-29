import React, { useState, useEffect } from 'react';

function DashboardHome() {
  const [empCount, setEmpCount] = useState(0);
  const [deptCount, setDeptCount] = useState(0);

  // Fetch real counts from backend instead of dummy numbers
  useEffect(() => {
    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => setEmpCount(data.count || 0))
      .catch(err => console.error('Error fetching employee count:', err));

    fetch('http://localhost:5000/api/departments')
      .then(res => res.json())
      .then(data => setDeptCount(data.count || 0))
      .catch(err => console.error('Error fetching department count:', err));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard Overview</h1>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Employees</h3>
          <p className="text-3xl font-bold text-gray-800">{empCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Departments</h3>
          <p className="text-3xl font-bold text-gray-800">{deptCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Recent Requests</h3>
          <p className="text-3xl font-bold text-gray-800">12</p>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="font-bold text-lg mb-4 text-gray-700">Recent Activities</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-3 font-semibold text-gray-600">Activity</th>
                <th className="p-3 font-semibold text-gray-600">Date</th>
                <th className="p-3 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-3">New employee onboarded</td>
                <td className="p-3 text-gray-500">Oct 24, 2023</td>
                <td className="p-3 text-green-600 font-medium">Completed</td>
              </tr>
              <tr className="border-b">
                <td className="p-3">Salary adjustments applied</td>
                <td className="p-3 text-gray-500">Oct 22, 2023</td>
                <td className="p-3 text-green-600 font-medium">Completed</td>
              </tr>
              <tr>
                <td className="p-3">Leave request submitted</td>
                <td className="p-3 text-gray-500">Oct 20, 2023</td>
                <td className="p-3 text-yellow-600 font-medium">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
