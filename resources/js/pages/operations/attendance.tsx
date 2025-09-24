import React, { useMemo, useState } from 'react';
import AdminLayout from '@/layouts/dashboard-layout';
import { usePage } from '@inertiajs/react';
import dayjs from 'dayjs';

const MOCK_USERS = [
  { id: 1, name: 'John Banda', department: 'Operations', role: 'Sergeant', status: 'Present', clock_in: '08:03', clock_out: '16:45' },
  { id: 2, name: 'Mary Phiri', department: 'HR', role: 'Admin Staff', status: 'Absent', clock_in: null, clock_out: null },
  { id: 3, name: 'James Kamanga', department: 'Training', role: 'Officer', status: 'On Leave', clock_in: null, clock_out: null },
  { id: 4, name: 'Grace Mwale', department: 'Operations', role: 'Officer', status: 'Present', clock_in: '07:55', clock_out: null },
  { id: 5, name: 'Peter Zuze', department: 'Finance', role: 'Accountant', status: 'Present', clock_in: '08:10', clock_out: '17:00' },
];

const MOCK_WEEKLY = [
  { date: dayjs().subtract(4, 'day').format('ddd DD'), status: 'Present', in: '08:03', out: '16:40' },
  { date: dayjs().subtract(3, 'day').format('ddd DD'), status: 'Present', in: '08:10', out: '16:50' },
  { date: dayjs().subtract(2, 'day').format('ddd DD'), status: 'Absent', in: '-', out: '-' },
  { date: dayjs().subtract(1, 'day').format('ddd DD'), status: 'Present', in: '08:00', out: '16:45' },
  { date: dayjs().format('ddd DD'), status: 'Present', in: '08:05', out: '-' },
];

export default function AttendanceDashboard() {
  // Inertia exposes user info if you shared it in HandleInertiaRequests
  const { auth } = usePage().props;
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [status, setStatus] = useState('All');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const users = useMemo(() => MOCK_USERS, []);

  const filtered = useMemo(() => {
    return users.filter(u => {
      if (department !== 'All' && u.department !== department) return false;
      if (status !== 'All' && u.status !== status) return false;
      if (query && !u.name.toLowerCase().includes(query.toLowerCase())) return false;
      // dateRange filtering would be applied once server data exists
      return true;
    });
  }, [users, department, status, query]);

  // stat cards calculations (mock)
  const stats = useMemo(() => {
    const present = users.filter(u => u.status === 'Present').length;
    const absent = users.filter(u => u.status === 'Absent').length;
    const leave = users.filter(u => u.status === 'On Leave').length;
    const avgHours = '8h 15m'; // mock
    return { present, absent, leave, avgHours };
  }, [users]);

  return (
    <AdminLayout title="Attendance">
      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Present Today" value={stats.present} color="green" />
        <StatCard label="Absent Today" value={stats.absent} color="red" />
        <StatCard label="On Leave" value={stats.leave} color="yellow" />
        <StatCard label="Avg Hours" value={stats.avgHours} color="indigo" />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow p-4 mb-6 flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex-1 flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name..."
            className="flex-1 border rounded-lg px-4 py-2"
          />
          <select className="border rounded-lg px-4 py-2" value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option>All</option>
            <option>Operations</option>
            <option>HR</option>
            <option>Training</option>
            <option>Finance</option>
          </select>
          <select className="border rounded-lg px-4 py-2" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>Present</option>
            <option>Absent</option>
            <option>On Leave</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input type="date" className="border rounded-lg px-3 py-2" value={dateRange.from} onChange={(e) => setDateRange(d => ({...d, from: e.target.value}))} />
          <input type="date" className="border rounded-lg px-3 py-2" value={dateRange.to} onChange={(e) => setDateRange(d => ({...d, to: e.target.value}))} />
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow" onClick={() => {/* apply filter */}}>Apply</button>
        </div>
      </div>

      {/* Desktop Table / Mobile Cards */}
      <div className="bg-white rounded-xl shadow p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Attendance Records</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border rounded-lg text-sm">Export CSV</button>
            <button className="px-3 py-2 border rounded-lg text-sm">Export PDF</button>
            <button className="px-3 py-2 bg-green-600 text-white rounded-lg" onClick={() => { setSelectedUser(null); setShowRegisterModal(true); }}>
              Register Attendance
            </button>
          </div>
        </div>

        {/* Table for md+ */}
        <div className="hidden md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600">
                <th className="p-3">Name</th>
                <th className="p-3">Department</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3">Clock In</th>
                <th className="p-3">Clock Out</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.department}</td>
                  <td className="p-3">{u.role}</td>
                  <td className="p-3"><StatusBadge status={u.status} /></td>
                  <td className="p-3">{u.clock_in || '-'}</td>
                  <td className="p-3">{u.clock_out || '-'}</td>
                  <td className="p-3">
                    <button className="text-blue-600 mr-3" onClick={() => { setSelectedUser(u); setShowDetailModal(true); }}>View</button>
                    <button className="text-indigo-600" onClick={() => { setSelectedUser(u); setShowRegisterModal(true); }}>Register</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile list */}
        <div className="md:hidden space-y-3">
          {filtered.map(u => (
            <div key={u.id} className="border rounded-lg p-3 flex justify-between items-center">
              <div>
                <div className="font-semibold">{u.name}</div>
                <div className="text-xs text-gray-500">{u.department} • {u.role}</div>
                <div className="mt-2"><StatusBadge status={u.status} /></div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-sm">{u.clock_in || '-'}</div>
                <div className="text-sm">{u.clock_out || '-'}</div>
                <div className="flex gap-2 mt-2">
                  <button className="text-blue-600 text-sm" onClick={() => { setSelectedUser(u); setShowDetailModal(true); }}>View</button>
                  <button className="text-indigo-600 text-sm" onClick={() => { setSelectedUser(u); setShowRegisterModal(true); }}>Register</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedUser && (
        <Modal onClose={() => setShowDetailModal(false)} title={`Attendance - ${selectedUser.name}`}>
          <div className="space-y-2">
            {MOCK_WEEKLY.map((w, i) => (
              <div key={i} className="flex justify-between items-center border-b py-2">
                <div className="w-24 text-sm">{w.date}</div>
                <div className="flex-1 text-sm">{w.status}</div>
                <div className="w-20 text-sm">{w.in}</div>
                <div className="w-20 text-sm">{w.out}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button className="px-3 py-2 rounded-lg bg-gray-200" onClick={() => setShowDetailModal(false)}>Close</button>
          </div>
        </Modal>
      )}

      {/* Register Modal */}
      {showRegisterModal && (
        <Modal onClose={() => setShowRegisterModal(false)} title={selectedUser ? `Register - ${selectedUser.name}` : 'Register Attendance'}>
          <RegisterForm user={selectedUser} onCancel={() => setShowRegisterModal(false)} />
        </Modal>
      )}
    </AdminLayout>
  );
}

/* ---------- small components ---------- */

function StatCard({ label, value, color = 'indigo' }) {
  const colorMap = {
    green: ['text-green-600', 'bg-green-50'],
    red: ['text-red-600', 'bg-red-50'],
    yellow: ['text-yellow-600', 'bg-yellow-50'],
    indigo: ['text-indigo-600', 'bg-indigo-50'],
  };
  const [txt, bg] = colorMap[color] || colorMap.indigo;

  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center">
      <div className="text-sm text-gray-500">{label}</div>
      <div className={`mt-2 text-2xl font-bold ${txt}`}>{value}</div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    Present: 'bg-green-100 text-green-700',
    Absent: 'bg-red-100 text-red-700',
    'On Leave': 'bg-yellow-100 text-yellow-700',
  };
  return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${map[status] || 'bg-gray-100 text-gray-700'}`}>{status}</span>;
}

function Modal({ children, title, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

function RegisterForm({ user, onCancel }) {
  const [status, setStatus] = React.useState('Present');
  const [clockIn, setClockIn] = React.useState('');
  const [clockOut, setClockOut] = React.useState('');
  const [date, setDate] = React.useState(dayjs().format('YYYY-MM-DD'));

  function submit(e) {
    e.preventDefault();
    // For now we will console.log; later wire to API via Inertia.post('/api/attendance', {...})
    console.log({ user: user?.id || 'manual', date, status, clockIn, clockOut });
    alert('Saved (mock) — backend not hooked yet.');
    onCancel();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="text-sm block mb-1">Employee</label>
        <input type="text" readOnly value={user ? user.name : 'Manual entry'} className="w-full border rounded-lg px-3 py-2 bg-gray-50" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm block mb-1">Date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="text-sm block mb-1">Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option>Present</option>
            <option>Absent</option>
            <option>On Leave</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-sm block mb-1">Clock In</label>
          <input type="time" value={clockIn} onChange={e => setClockIn(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="text-sm block mb-1">Clock Out</label>
          <input type="time" value={clockOut} onChange={e => setClockOut(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-2 rounded-lg bg-gray-200">Cancel</button>
        <button type="submit" className="px-3 py-2 rounded-lg bg-indigo-600 text-white">Save</button>
      </div>
    </form>
  );
}
