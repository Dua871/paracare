import React, { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useDashboard } from '../hooks/useDashboard';
import Card from '../components/common/Card';
import StatCard from '../components/dashboard/StatCard';
import UpcomingAppointments from '../components/dashboard/UpcomingAppointments';
import RecentPatients from '../components/dashboard/RecentPatients';
import Alert from '../components/common/Alert';
import { 
  User, 
  Calendar, 
  Users, 
  CalendarDays,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  Activity
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { stats, loading, error, fetchStats } = useDashboard();

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Message de bienvenue */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <User className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-blue-900">
                Bienvenue, {user?.fullName} ! 👋
              </h3>
              <p className="mt-2 text-sm text-blue-700">
                Voici un aperçu de votre activité aujourd'hui.
              </p>
            </div>
          </div>
        </div>

        {/* Alertes d'erreur */}
        {error && (
          <div className="mb-6">
            <Alert type="error" onClose={() => {}}>
              {error}
            </Alert>
          </div>
        )}

        {/* Spinner de chargement */}
        {loading && !stats && (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Statistiques */}
        {stats && (
          <>
            {/* Cartes de statistiques principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Total Patients"
                value={stats.overview.totalPatients}
                icon={Users}
                color="blue"
                link="/patients"
              />
              <StatCard
                title="Aujourd'hui"
                value={stats.overview.todayAppointments}
                icon={Calendar}
                color="purple"
                subtitle="Rendez-vous du jour"
                link="/appointments"
              />
              <StatCard
                title="À venir"
                value={stats.overview.upcomingAppointments}
                icon={CalendarDays}
                color="orange"
                subtitle="Rendez-vous prévus"
                link="/planning"
              />
              <StatCard
                title="Taux de présence"
                value={`${stats.overview.completionRate}%`}
                icon={TrendingUp}
                color="green"
                subtitle={`${stats.overview.noShowRate}% absents`}
              />
            </div>

            {/* Statistiques secondaires */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 bg-green-100 rounded-lg p-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Terminés</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {stats.overview.completedAppointments}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 bg-red-100 rounded-lg p-2">
                    <XCircle className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Annulés</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {stats.overview.cancelledAppointments}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 bg-yellow-100 rounded-lg p-2">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Absents</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {stats.overview.noShowAppointments}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 bg-blue-100 rounded-lg p-2">
                    <Activity className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total RDV</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {stats.overview.totalAppointments}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Listes des prochains rendez-vous et patients récents */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <UpcomingAppointments appointments={stats.nextAppointments} />
              <RecentPatients patients={stats.recentPatients} />
            </div>
          </>
        )}

        {/* Informations du profil */}
        <Card title="Informations du Profil">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Nom complet</p>
                <p className="text-base text-gray-900">{user?.fullName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="text-base text-gray-900">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Téléphone</p>
                <p className="text-base text-gray-900">{user?.phone}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Spécialité</p>
                <p className="text-base text-gray-900">{user?.specialty}</p>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
