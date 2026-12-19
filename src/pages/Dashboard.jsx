import WelcomeBanner from "../components/WelcomeBanner";
import StatsCards from "../components/StatsCards";
import QuickActions from "../components/QuickActions";
import RecentRequests from "../components/RecentRequests";
import CommunityUpdates from "../components/CommunityUpdates";

function Dashboard() {
  return (
    <div className="dashboard-page">

      {/* Personalized Welcome Banner */}

      <WelcomeBanner />

      {/* Request Statistics */}

      <StatsCards />

      {/* Quick Service Actions */}

      <QuickActions />

      {/* Recent Document Requests */}

      <RecentRequests />

      {/* Community Updates and Office Information */}

      <CommunityUpdates />

    </div>
  );
}

export default Dashboard;