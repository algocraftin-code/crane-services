import React, { useState } from 'react';

export default function AdminPage({ config, setConfig, cranes, setCranes, quotes, setQuotes }) {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState('QUOTES');

  const [newCrane, setNewCrane] = useState({
    modelName: '',
    type: 'HYDRA',
    capacity: '',
    boomLength: '',
    status: 'AVAILABLE',
    description: ''
  });

  const handleLogin = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      setIsAuth(true);
      setError('');
    } else {
      setError('Invalid credentials. Use demo credentials: admin / admin123');
    }
  };

  const addCrane = (e) => {
    e.preventDefault();
    if (!newCrane.modelName || !newCrane.capacity) return;
    setCranes([
      {
        ...newCrane,
        id: Date.now(),
        imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80'
      },
      ...cranes
    ]);
    setNewCrane({ modelName: '', type: 'HYDRA', capacity: '', boomLength: '', status: 'AVAILABLE', description: '' });
  };

  if (!isAuth) {
    return (
      <div className="py-20 max-w-md mx-auto px-4 animate-reveal">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
          <h1 className="text-2xl font-extrabold uppercase text-white mb-1">Admin Login</h1>
          <p className="text-xs text-slate-400 mb-6">Demo Login: admin / admin123</p>
          {error && <div className="bg-red-500/20 border border-red-500 text-red-300 text-xs p-3 rounded mb-4">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm"
            />
            <input
              type="password"
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm"
            />
            <button type="submit" className="w-full bg-yellow-400 text-slate-950 font-extrabold uppercase py-3 rounded-lg text-sm cursor-pointer">
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="flex flex-wrap justify-between items-center gap-4 pb-6 mb-8 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-extrabold uppercase text-white">Owner Admin Dashboard</h1>
          <p className="text-xs text-slate-400">Manage customer quotations, crane fleet, and business contact details</p>
        </div>
        <button onClick={() => setIsAuth(false)} className="bg-slate-800 hover:bg-red-600 text-white text-xs font-bold uppercase px-4 py-2 rounded-lg cursor-pointer">
          Logout
        </button>
      </div>

      <div className="flex gap-2 mb-8">
        {[
          { id: 'QUOTES', label: `Quote Requests (${quotes.length})` },
          { id: 'FLEET', label: `Manage Cranes (${cranes.length})` },
          { id: 'SETTINGS', label: 'Business Info & Placeholders' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`px-4 py-2.5 rounded-lg font-bold text-xs uppercase cursor-pointer ${
              tab === item.id ? 'bg-yellow-400 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'QUOTES' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-yellow-400 uppercase text-xs">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Service / Crane</th>
                <th className="p-4">Location & Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Call</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {quotes.map((q) => (
                <tr key={q.id}>
                  <td className="p-4">
                    <div className="font-bold text-white">{q.customerName}</div>
                    <div className="text-xs text-slate-400">{q.mobileNumber}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-yellow-400 font-semibold">{q.craneType}</div>
                    <div className="text-xs text-slate-400">{q.rentalDuration}</div>
                  </td>
                  <td className="p-4">
                    <div>{q.projectLocation}</div>
                    <div className="text-xs text-slate-400">{q.requiredDate}</div>
                  </td>
                  <td className="p-4">
                    <select
                      value={q.status}
                      onChange={(e) =>
                        setQuotes(quotes.map((item) => (item.id === q.id ? { ...item, status: e.target.value } : item)))
                      }
                      className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs font-bold text-yellow-400"
                    >
                      <option value="NEW">NEW</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="QUOTED">QUOTED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <a href={`tel:${q.mobileNumber}`} className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded">
                      Call
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'FLEET' && (
        <div className="grid lg:grid-cols-3 gap-8">
          <form onSubmit={addCrane} className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
            <h3 className="font-bold uppercase text-yellow-400">Add Crane to Fleet</h3>
            <input
              required
              placeholder="Model Name (e.g. ACE F150)"
              value={newCrane.modelName}
              onChange={(e) => setNewCrane({ ...newCrane, modelName: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
            <select
              value={newCrane.type}
              onChange={(e) => setNewCrane({ ...newCrane, type: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            >
              <option value="HYDRA">HYDRA</option>
              <option value="FARANA">FARANA</option>
            </select>
            <input
              required
              placeholder="Capacity (e.g. [CAPACITY_TONS])"
              value={newCrane.capacity}
              onChange={(e) => setNewCrane({ ...newCrane, capacity: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Boom Length (e.g. [BOOM_LENGTH])"
              value={newCrane.boomLength}
              onChange={(e) => setNewCrane({ ...newCrane, boomLength: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
            <textarea
              placeholder="Specifications / Description"
              value={newCrane.description}
              onChange={(e) => setNewCrane({ ...newCrane, description: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
            <button type="submit" className="w-full bg-yellow-400 text-slate-950 font-extrabold uppercase py-2.5 rounded text-xs cursor-pointer">
              + Add Crane
            </button>
          </form>

          <div className="lg:col-span-2 space-y-4">
            {cranes.map((c) => (
              <div key={c.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-yellow-400">{c.type} • {c.capacity}</span>
                  <h4 className="font-bold text-white">{c.modelName}</h4>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setCranes(
                        cranes.map((item) =>
                          item.id === c.id ? { ...item, status: item.status === 'AVAILABLE' ? 'ON_DUTY' : 'AVAILABLE' } : item
                        )
                      )
                    }
                    className="text-xs bg-slate-800 px-3 py-1.5 rounded font-semibold cursor-pointer"
                  >
                    {c.status}
                  </button>
                  <button
                    onClick={() => setCranes(cranes.filter((item) => item.id !== c.id))}
                    className="text-xs bg-red-600/20 text-red-400 border border-red-600/40 px-3 py-1.5 rounded cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'SETTINGS' && (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl max-w-2xl space-y-4">
          <h3 className="font-bold uppercase text-yellow-400">Business Information (Updates Live Across Website)</h3>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Company Name</label>
            <input
              value={config.companyName}
              onChange={(e) => setConfig({ ...config, companyName: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Phone Number</label>
              <input
                value={config.phone}
                onChange={(e) => setConfig({ ...config, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">WhatsApp Number</label>
              <input
                value={config.whatsapp}
                onChange={(e) => setConfig({ ...config, whatsapp: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Email Address</label>
            <input
              value={config.email}
              onChange={(e) => setConfig({ ...config, email: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 block mb-1">Business Address</label>
            <input
              value={config.address}
              onChange={(e) => setConfig({ ...config, address: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
