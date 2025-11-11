const Settings = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>

            <div className="space-y-6">
                {/* General Settings */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">General Settings</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Site Name
                            </label>
                            <input
                                type="text"
                                className="input"
                                defaultValue="EduConnect"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Site Description
                            </label>
                            <textarea
                                className="input"
                                rows="3"
                                defaultValue="Educational platform for students and administrators"
                            />
                        </div>
                    </div>
                </div>

                {/* Notification Settings */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Notifications</h2>
                    <div className="space-y-3">
                        <label className="flex items-center gap-3">
                            <input type="checkbox" className="w-4 h-4 text-primary-600" defaultChecked />
                            <span className="text-gray-700">Email notifications</span>
                        </label>
                        <label className="flex items-center gap-3">
                            <input type="checkbox" className="w-4 h-4 text-primary-600" defaultChecked />
                            <span className="text-gray-700">New admission alerts</span>
                        </label>
                        <label className="flex items-center gap-3">
                            <input type="checkbox" className="w-4 h-4 text-primary-600" />
                            <span className="text-gray-700">User activity reports</span>
                        </label>
                    </div>
                </div>

                {/* Security Settings */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Security</h2>
                    <div className="space-y-4">
                        <button className="btn btn-primary">Change Password</button>
                        <button className="btn btn-outline">Enable Two-Factor Authentication</button>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button className="btn btn-primary">Save Settings</button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
