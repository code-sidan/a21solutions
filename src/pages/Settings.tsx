import React, { useState } from 'react';
import { Settings as SettingsIcon, Building, Users, Bell, CreditCard, Lock, Palette, Globe, Clock, Save } from 'lucide-react';
import { Button, Card, Input, Badge } from '../components/ui';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('business');

  const tabs = [
    { id: 'business', label: 'Business Info', icon: <Building className="w-4 h-4" /> },
    { id: 'users', label: 'Users & Roles', icon: <Users className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Lock className="w-4 h-4" /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette className="w-4 h-4" /> },
    { id: 'localization', label: 'Localization', icon: <Globe className="w-4 h-4" /> },
    { id: 'hours', label: 'Business Hours', icon: <Clock className="w-4 h-4" /> }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your business preferences</p>
        </div>
        <Button leftIcon={<Save className="w-4 h-4" />}>
          Save Changes
        </Button>
      </div>

      {/* Tabs */}
      <Card>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all
                ${activeTab === tab.id
                  ? 'bg-primary-100 text-primary-900 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Business Info */}
      {activeTab === 'business' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                  <Input defaultValue="Luxe Beauty Salon" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                  <Input type="email" defaultValue="info@luxebeauty.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <Input defaultValue="(555) 123-4567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                  <Input defaultValue="www.luxebeauty.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <Input defaultValue="123 Main Street, Suite 100" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <Input defaultValue="New York" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <Input defaultValue="NY" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                  <Input defaultValue="10001" />
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Facebook</label>
                <Input placeholder="facebook.com/yourpage" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instagram</label>
                <Input placeholder="instagram.com/yourprofile" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Twitter</label>
                <Input placeholder="twitter.com/yourprofile" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">TikTok</label>
                <Input placeholder="tiktok.com/@yourprofile" />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Users & Roles */}
      {activeTab === 'users' && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Team Members</h2>
            <Button size="sm">Invite User</Button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'John Doe', email: 'john@luxe.com', role: 'Owner', status: 'Active' },
              { name: 'Jane Smith', email: 'jane@luxe.com', role: 'Manager', status: 'Active' },
              { name: 'Emily Chen', email: 'emily@luxe.com', role: 'Staff', status: 'Active' },
              { name: 'Michael Brown', email: 'michael@luxe.com', role: 'Staff', status: 'Invited' }
            ].map((user, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={user.status === 'Active' ? 'success' : 'warning'}>
                    {user.status}
                  </Badge>
                  <span className="text-sm font-medium text-gray-700">{user.role}</span>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Email Notifications</h2>
            <div className="space-y-4">
              {[
                { label: 'New appointment bookings', description: 'Receive emails when clients book appointments' },
                { label: 'Appointment cancellations', description: 'Get notified when appointments are cancelled' },
                { label: 'Payment confirmations', description: 'Receive payment confirmation emails' },
                { label: 'Daily summary', description: 'Get a daily summary of your appointments' },
                { label: 'Weekly reports', description: 'Receive weekly performance reports' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{item.label}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">SMS Notifications</h2>
            <div className="space-y-4">
              {[
                { label: 'Appointment reminders', description: 'Send SMS reminders to clients' },
                { label: 'Booking confirmations', description: 'Send confirmation SMS after booking' },
                { label: 'Staff notifications', description: 'Notify staff about new appointments' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{item.label}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Payments */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h2>
            <div className="space-y-3">
              {[
                { name: 'Stripe', connected: true, icon: '💳' },
                { name: 'PayPal', connected: false, icon: '🅿️' },
                { name: 'Square', connected: true, icon: '⬜' },
                { name: 'Cash', connected: true, icon: '💵' }
              ].map((method, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{method.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{method.name}</h3>
                      <p className="text-sm text-gray-600">
                        {method.connected ? 'Connected' : 'Not connected'}
                      </p>
                    </div>
                  </div>
                  <Button variant={method.connected ? 'outline' : 'primary'} size="sm">
                    {method.connected ? 'Configure' : 'Connect'}
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Tax Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sales Tax Rate (%)</label>
                <Input type="number" defaultValue="8.5" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="autoTax" defaultChecked className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
                <label htmlFor="autoTax" className="text-sm text-gray-700">
                  Automatically calculate tax on all transactions
                </label>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Security */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Password & Authentication</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                <Input type="password" placeholder="Enter current password" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                <Input type="password" placeholder="Enter new password" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                <Input type="password" placeholder="Confirm new password" />
              </div>
              <Button>Update Password</Button>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Two-Factor Authentication</h2>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900">Enable 2FA</h3>
                <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
              </div>
              <Button variant="primary">Enable</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Appearance */}
      {activeTab === 'appearance' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Theme</h2>
            <div className="grid grid-cols-3 gap-4">
              {['Light', 'Dark', 'Auto'].map((theme) => (
                <div
                  key={theme}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 cursor-pointer transition-all"
                >
                  <div className="text-center">
                    <div className={`w-full h-32 rounded-lg mb-3 ${theme === 'Dark' ? 'bg-gray-900' : 'bg-white border border-gray-200'}`}></div>
                    <p className="font-medium text-gray-900">{theme}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Brand Colors</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" defaultValue="#8B5CF6" className="w-12 h-10 rounded border border-gray-300" />
                  <Input defaultValue="#8B5CF6" className="flex-1" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" defaultValue="#EC4899" className="w-12 h-10 rounded border border-gray-300" />
                  <Input defaultValue="#EC4899" className="flex-1" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Localization */}
      {activeTab === 'localization' && (
        <div className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Regional Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                  <option>(GMT-5:00) Eastern Time</option>
                  <option>(GMT-6:00) Central Time</option>
                  <option>(GMT-7:00) Mountain Time</option>
                  <option>(GMT-8:00) Pacific Time</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                  <option>CAD ($)</option>
                </select>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Business Hours */}
      {activeTab === 'hours' && (
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Operating Hours</h2>
          <div className="space-y-3">
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
              <div key={day} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-32">
                  <span className="font-medium text-gray-900">{day}</span>
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <Input type="time" defaultValue={day === 'Sunday' ? '' : '09:00'} className="w-32" />
                  <span className="text-gray-600">to</span>
                  <Input type="time" defaultValue={day === 'Sunday' ? '' : '18:00'} className="w-32" />
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    defaultChecked={day !== 'Sunday'}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">Open</span>
                </label>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Settings;
