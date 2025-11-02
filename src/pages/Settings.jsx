import React, { useState } from 'react';
import Layout from '../components/Layout';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('application');

  const [applicationSettings, setApplicationSettings] = useState({
    companyName: 'TechCorp Solutions',
    companyAddress: '123 Business Street, City, State 12345',
    companyPhone: '+1-555-0123',
    companyEmail: 'info@techcorp.com',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    currency: 'USD'
  });

  const [currencySettings, setCurrencySettings] = useState({
    primaryCurrency: 'USD',
    secondaryCurrency: 'EUR',
    exchangeRate: 0.85,
    decimalPlaces: 2
  });

  const [mailSettings, setMailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUsername: 'noreply@techcorp.com',
    smtpPassword: '',
    fromEmail: 'noreply@techcorp.com',
    fromName: 'TechCorp HR'
  });

  const [taxSettings, setTaxSettings] = useState([
    { id: 1, name: 'Federal Income Tax', rate: 22, type: 'Percentage', status: 'Active' },
    { id: 2, name: 'Social Security', rate: 6.2, type: 'Percentage', status: 'Active' },
    { id: 3, name: 'Medicare', rate: 1.45, type: 'Percentage', status: 'Active' }
  ]);

  const [userManagement, setUserManagement] = useState([
    { id: 1, name: 'John Admin', email: 'admin@techcorp.com', role: 'Super Admin', status: 'Active' },
    { id: 2, name: 'Jane Manager', email: 'manager@techcorp.com', role: 'HR Manager', status: 'Active' },
    { id: 3, name: 'Bob User', email: 'user@techcorp.com', role: 'Employee', status: 'Active' }
  ]);

  const [roles, setRoles] = useState([
    { id: 1, name: 'Super Admin', permissions: ['All'], status: 'Active' },
    { id: 2, name: 'HR Manager', permissions: ['Employees', 'Payroll', 'Reports'], status: 'Active' },
    { id: 3, name: 'Employee', permissions: ['Profile', 'Attendance'], status: 'Active' }
  ]);

  const [users, setUsers] = useState([
    { id: 1, username: 'john_admin', email: 'admin@techcorp.com', role: 'Super Admin', lastLogin: '2024-01-15', status: 'Active' },
    { id: 2, username: 'jane_mgr', email: 'manager@techcorp.com', role: 'HR Manager', lastLogin: '2024-01-14', status: 'Active' }
  ]);

  const [languages, setLanguages] = useState([
    { id: 1, name: 'English', code: 'en', status: 'Active', default: true },
    { id: 2, name: 'Spanish', code: 'es', status: 'Inactive', default: false },
    { id: 3, name: 'French', code: 'fr', status: 'Inactive', default: false }
  ]);

  const handleSaveSettings = (section) => {
    alert(`${section} settings saved successfully!`);
  };

  const handleAddTax = () => {
    const newTax = {
      id: taxSettings.length + 1,
      name: '',
      rate: 0,
      type: 'Percentage',
      status: 'Active'
    };
    setTaxSettings([...taxSettings, newTax]);
  };

  const handleDeleteTax = (id) => {
    setTaxSettings(taxSettings.filter(tax => tax.id !== id));
  };

  const renderApplicationSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <label className="form-label">Company Name</label>
          <input
            type="text"
            className="form-input"
            value={applicationSettings.companyName}
            onChange={(e) => setApplicationSettings({...applicationSettings, companyName: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Company Phone</label>
          <input
            type="tel"
            className="form-input"
            value={applicationSettings.companyPhone}
            onChange={(e) => setApplicationSettings({...applicationSettings, companyPhone: e.target.value})}
          />
        </div>
        <div className="form-group md:col-span-2">
          <label className="form-label">Company Address</label>
          <textarea
            className="form-input"
            rows="3"
            value={applicationSettings.companyAddress}
            onChange={(e) => setApplicationSettings({...applicationSettings, companyAddress: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Company Email</label>
          <input
            type="email"
            className="form-input"
            value={applicationSettings.companyEmail}
            onChange={(e) => setApplicationSettings({...applicationSettings, companyEmail: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Timezone</label>
          <select
            className="form-select"
            value={applicationSettings.timezone}
            onChange={(e) => setApplicationSettings({...applicationSettings, timezone: e.target.value})}
          >
            <option value="America/New_York">Eastern Time</option>
            <option value="America/Chicago">Central Time</option>
            <option value="America/Denver">Mountain Time</option>
            <option value="America/Los_Angeles">Pacific Time</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Date Format</label>
          <select
            className="form-select"
            value={applicationSettings.dateFormat}
            onChange={(e) => setApplicationSettings({...applicationSettings, dateFormat: e.target.value})}
          >
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Currency</label>
          <select
            className="form-select"
            value={applicationSettings.currency}
            onChange={(e) => setApplicationSettings({...applicationSettings, currency: e.target.value})}
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="JPY">JPY (¥)</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end">
        <button onClick={() => handleSaveSettings('Application')} className="btn btn-success">Save Settings</button>
      </div>
    </div>
  );

  const renderCurrencySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <label className="form-label">Primary Currency</label>
          <select
            className="form-select"
            value={currencySettings.primaryCurrency}
            onChange={(e) => setCurrencySettings({...currencySettings, primaryCurrency: e.target.value})}
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Secondary Currency</label>
          <select
            className="form-select"
            value={currencySettings.secondaryCurrency}
            onChange={(e) => setCurrencySettings({...currencySettings, secondaryCurrency: e.target.value})}
          >
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="USD">USD ($)</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Exchange Rate</label>
          <input
            type="number"
            step="0.01"
            className="form-input"
            value={currencySettings.exchangeRate}
            onChange={(e) => setCurrencySettings({...currencySettings, exchangeRate: parseFloat(e.target.value)})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Decimal Places</label>
          <input
            type="number"
            min="0"
            max="4"
            className="form-input"
            value={currencySettings.decimalPlaces}
            onChange={(e) => setCurrencySettings({...currencySettings, decimalPlaces: parseInt(e.target.value)})}
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button onClick={() => handleSaveSettings('Currency')} className="btn btn-success">Save Settings</button>
      </div>
    </div>
  );

  const renderMailSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="form-group">
          <label className="form-label">SMTP Host</label>
          <input
            type="text"
            className="form-input"
            value={mailSettings.smtpHost}
            onChange={(e) => setMailSettings({...mailSettings, smtpHost: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">SMTP Port</label>
          <input
            type="number"
            className="form-input"
            value={mailSettings.smtpPort}
            onChange={(e) => setMailSettings({...mailSettings, smtpPort: parseInt(e.target.value)})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">SMTP Username</label>
          <input
            type="email"
            className="form-input"
            value={mailSettings.smtpUsername}
            onChange={(e) => setMailSettings({...mailSettings, smtpUsername: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">SMTP Password</label>
          <input
            type="password"
            className="form-input"
            value={mailSettings.smtpPassword}
            onChange={(e) => setMailSettings({...mailSettings, smtpPassword: e.target.value})}
            placeholder="Enter password"
          />
        </div>
        <div className="form-group">
          <label className="form-label">From Email</label>
          <input
            type="email"
            className="form-input"
            value={mailSettings.fromEmail}
            onChange={(e) => setMailSettings({...mailSettings, fromEmail: e.target.value})}
          />
        </div>
        <div className="form-group">
          <label className="form-label">From Name</label>
          <input
            type="text"
            className="form-input"
            value={mailSettings.fromName}
            onChange={(e) => setMailSettings({...mailSettings, fromName: e.target.value})}
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button onClick={() => handleSaveSettings('Mail')} className="btn btn-success">Save Settings</button>
      </div>
    </div>
  );

  const renderTaxSettings = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Tax Configuration</h3>
        <button onClick={handleAddTax} className="btn btn-primary">Add Tax</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tax Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rate</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {taxSettings.map((tax) => (
              <tr key={tax.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="text"
                    className="form-input"
                    value={tax.name}
                    onChange={(e) => {
                      const updated = taxSettings.map(t =>
                        t.id === tax.id ? {...t, name: e.target.value} : t
                      );
                      setTaxSettings(updated);
                    }}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="number"
                    step="0.01"
                    className="form-input w-20"
                    value={tax.rate}
                    onChange={(e) => {
                      const updated = taxSettings.map(t =>
                        t.id === tax.id ? {...t, rate: parseFloat(e.target.value)} : t
                      );
                      setTaxSettings(updated);
                    }}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    className="form-select"
                    value={tax.type}
                    onChange={(e) => {
                      const updated = taxSettings.map(t =>
                        t.id === tax.id ? {...t, type: e.target.value} : t
                      );
                      setTaxSettings(updated);
                    }}
                  >
                    <option value="Percentage">Percentage</option>
                    <option value="Fixed">Fixed Amount</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    className="form-select"
                    value={tax.status}
                    onChange={(e) => {
                      const updated = taxSettings.map(t =>
                        t.id === tax.id ? {...t, status: e.target.value} : t
                      );
                      setTaxSettings(updated);
                    }}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleDeleteTax(tax.id)}
                    className="btn btn-danger text-xs px-3 py-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end">
        <button onClick={() => handleSaveSettings('Tax')} className="btn btn-success">Save Tax Settings</button>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {userManagement.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.role}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="btn btn-primary text-xs px-3 py-1 mr-2">Edit</button>
                  <button className="btn btn-danger text-xs px-3 py-1">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'application': return renderApplicationSettings();
      case 'currency': return renderCurrencySettings();
      case 'mail': return renderMailSettings();
      case 'tax': return renderTaxSettings();
      case 'user-management': return renderUserManagement();
      case 'roles': return <div>Role management interface would go here</div>;
      case 'users': return <div>User list interface would go here</div>;
      case 'language': return <div>Language settings interface would go here</div>;
      case 'backup': return <div>Backup and reset interface would go here</div>;
      default: return renderApplicationSettings();
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Software Settings</h1>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-1 mb-6 bg-gray-100 p-1 rounded-lg">
          {[
            { key: 'application', label: 'Application' },
            { key: 'currency', label: 'Currency' },
            { key: 'mail', label: 'Mail Setup' },
            { key: 'tax', label: 'Tax Setup' },
            { key: 'user-management', label: 'User Management' },
            { key: 'roles', label: 'Role List' },
            { key: 'users', label: 'User List' },
            { key: 'language', label: 'Language Setup' },
            { key: 'backup', label: 'Backup & Reset' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="data-table">
          <div className="table-header">
            <h2 className="table-title">
              {activeTab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} Settings
            </h2>
          </div>
          <div className="p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
