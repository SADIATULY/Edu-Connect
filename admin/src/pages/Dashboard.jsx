import { useState, useEffect } from 'react';
import { FiUsers, FiFileText, FiAward, FiTrendingUp } from 'react-icons/fi';
import { Line, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import adminService from '../services/adminService';
import { toast } from 'react-toastify';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const response = await adminService.getDashboardStats();
            console.log('Dashboard response:', response);

            if (response.success) {
                setStats({
                    totalUsers: response.stats?.totalUsers || 0,
                    totalAdmissions: response.stats?.totalAdmissions || 0,
                    totalResults: response.stats?.totalResults || 0,
                    activeUsers: response.stats?.activeUsers || 0,
                    recentUsers: response.recentUsers || [],
                    recentAdmissions: response.recentAdmissions || [],
                    admissionBreakdown: {
                        pending: response.stats?.pendingAdmissions || 0,
                        approved: response.stats?.approvedAdmissions || 0,
                        rejected: response.stats?.rejectedAdmissions || 0,
                        underReview: response.stats?.underReviewAdmissions || 0
                    }
                });
            } else {
                // Handle case where response doesn't have success flag
                console.error('Dashboard response missing success flag:', response);
                toast.error('Failed to load dashboard data - Invalid response format');
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            console.error('Error details:', error.response?.data || error.message);
            toast.error('Failed to load dashboard data');

            // Set empty stats to prevent UI errors
            setStats({
                totalUsers: 0,
                totalAdmissions: 0,
                totalResults: 0,
                activeUsers: 0,
                recentUsers: [],
                recentAdmissions: [],
                admissionBreakdown: {
                    pending: 0,
                    approved: 0,
                    rejected: 0,
                    underReview: 0
                }
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <div className="spinner mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    // If stats failed to load, show error state
    if (!stats) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Failed to Load Dashboard</h2>
                    <p className="text-gray-600 mb-4">Unable to fetch dashboard statistics</p>
                    <button
                        onClick={fetchDashboardData}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    const statCards = [
        {
            title: 'Total Users',
            value: stats?.totalUsers || 0,
            icon: FiUsers,
            color: 'bg-blue-500',
            textColor: 'text-blue-600',
            bgColor: 'bg-blue-50',
        },
        {
            title: 'Total Admissions',
            value: stats?.totalAdmissions || 0,
            icon: FiFileText,
            color: 'bg-green-500',
            textColor: 'text-green-600',
            bgColor: 'bg-green-50',
        },
        {
            title: 'Results Published',
            value: stats?.totalResults || 0,
            icon: FiAward,
            color: 'bg-purple-500',
            textColor: 'text-purple-600',
            bgColor: 'bg-purple-50',
        },
        {
            title: 'Active Users',
            value: stats?.activeUsers || 0,
            icon: FiTrendingUp,
            color: 'bg-orange-500',
            textColor: 'text-orange-600',
            bgColor: 'bg-orange-50',
        },
    ];

    // Chart data
    const lineChartData = {
        labels: stats?.growthData?.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Users',
                data: stats?.growthData?.users || [30, 45, 60, 75, 90, 100],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
            },
            {
                label: 'Admissions',
                data: stats?.growthData?.admissions || [10, 20, 35, 45, 60, 70],
                borderColor: 'rgb(34, 197, 94)',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                tension: 0.4,
            },
        ],
    };

    const barChartData = {
        labels: ['Pending', 'Approved', 'Rejected', 'Under Review'],
        datasets: [
            {
                label: 'Admissions',
                data: [
                    stats?.admissionBreakdown?.pending || 0,
                    stats?.admissionBreakdown?.approved || 0,
                    stats?.admissionBreakdown?.rejected || 0,
                    stats?.admissionBreakdown?.underReview || 0,
                ],
                backgroundColor: [
                    'rgba(234, 179, 8, 0.8)',
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                ],
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
            },
        },
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome to EduConnect Admin Panel</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm font-medium mb-1">{card.title}</p>
                                <p className="text-3xl font-bold text-gray-800">{card.value}</p>
                            </div>
                            <div className={`${card.bgColor} p-4 rounded-lg`}>
                                <card.icon className={`text-2xl ${card.textColor}`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Growth Chart */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Growth Trend</h2>
                    <div className="h-80">
                        <Line data={lineChartData} options={chartOptions} />
                    </div>
                </div>

                {/* Admission Status */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Admission Status</h2>
                    <div className="h-80">
                        <Bar data={barChartData} options={chartOptions} />
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Users */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Users</h2>
                    <div className="space-y-3">
                        {stats?.recentUsers && stats.recentUsers.length > 0 ? (
                            stats.recentUsers.slice(0, 5).map((user) => (
                                <div key={user._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-800">{user.fullName || user.name}</p>
                                        <p className="text-sm text-gray-600">{user.email}</p>
                                    </div>
                                    <span className="badge badge-primary">{user.role || 'user'}</span>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 text-center py-4">No recent users</p>
                        )}
                    </div>
                </div>

                {/* Recent Admissions */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Admissions</h2>
                    <div className="space-y-3">
                        {stats?.recentAdmissions && stats.recentAdmissions.length > 0 ? (
                            stats.recentAdmissions.slice(0, 5).map((admission) => (
                                <div key={admission._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-800">
                                            {admission.fullName || admission.userId?.fullName || admission.studentName || 'N/A'}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {admission.selectedProgram || admission.program || 'N/A'}
                                        </p>
                                    </div>
                                    <span
                                        className={`badge ${admission.status === 'Pending' || admission.status === 'pending'
                                                ? 'badge-warning'
                                                : admission.status === 'Approved' || admission.status === 'accepted'
                                                    ? 'badge-success'
                                                    : 'badge-danger'
                                            }`}
                                    >
                                        {admission.status}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500 text-center py-4">No recent admissions</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
