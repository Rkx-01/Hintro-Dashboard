import React, { useEffect, useState } from 'react';
import { PhoneCall, Clock, Zap, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import type { UserProfile, CallStats, CallSession } from '../types/api';
import { Sidebar } from '../components/Sidebar';
import { Topbar } from '../components/Topbar';
import { StatCard } from '../components/StatCard';
import { CallRow } from '../components/CallRow';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { formatDuration, formatRelativeTime, formatTime, formatDateHeading, getInitial } from '../utils/formatters';
import './DashboardPage.css';

export const DashboardPage: React.FC<{ onFeedbackOpen: () => void }> = ({ onFeedbackOpen }) => {
  const { userId, logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<CallStats | null>(null);
  const [calls, setCalls] = useState<CallSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!userId) return;
      setLoading(true);
      try {
        const [profileData, statsData, historyData] = await Promise.all([
          apiService.getProfile(userId),
          apiService.getStats(userId),
          apiService.getCallHistory(userId),
        ]);
        setProfile(profileData);
        setStats(statsData);
        setCalls(historyData.callSessions);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const groupCallsByDate = (sessions: CallSession[]) => {
    const groups: { [key: string]: CallSession[] } = {};
    sessions.forEach((call) => {
      const date = new Date(call.started_at).toDateString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(call);
    });
    return Object.entries(groups);
  };

  if (loading) {
    return <div className="loading-state">Loading dashboard...</div>;
  }

  const initials = profile ? `${profile.firstName[0]}${profile.lastName[0]}` : '??';

  return (
    <div className="dashboard-layout">
      <div className={`sidebar-wrapper ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)}>
        <Sidebar onFeedbackClick={onFeedbackOpen} isOpen={isSidebarOpen} />
      </div>

      <main className="main-content">
        <Topbar
          onLogoutClick={() => setShowLogoutModal(true)}
          initials={initials}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="dashboard-body">
          <div className="welcome-section">
            <div className="welcome-text">
              <h2 className="welcome-title">Hi, {profile?.firstName} 👋 Welcome to Hintro</h2>
              <p className="welcome-subtitle">Ready to make your next call smarter?</p>
            </div>
            <Button variant="primary">Start New Call</Button>
          </div>

          <div className="stats-grid">
            <StatCard
              label="Total Sessions"
              value={stats?.totalSessions ?? 0}
              icon={<PhoneCall size={20} />}
              iconBg="var(--color-stat-sessions-bg)"
            />
            <StatCard
              label="Average Duration"
              value={formatDuration(stats?.averageDuration ?? 0)}
              icon={<Clock size={20} />}
              iconBg="var(--color-stat-duration-bg)"
            />
            <StatCard
              label="AI Used"
              value={`${stats?.totalAIInteractions ?? 0} times`}
              icon={<Zap size={20} />}
              iconBg="var(--color-stat-ai-bg)"
            />
            <StatCard
              label="Last Session"
              value={formatRelativeTime(stats?.lastSession?.[0])}
              icon={<Calendar size={20} />}
              iconBg="var(--color-stat-last-bg)"
            />
          </div>

          <section className="recent-calls">
            <h3 className="section-title">Recent calls</h3>

            {calls.length === 0 ? (
              <div className="empty-calls">
                <div className="empty-icon-wrapper">
                  <Calendar size={40} color="var(--color-brand-primary)" />
                </div>
                <h4 className="empty-title">No Recent Calls</h4>
                <p className="empty-desc">
                  Connect your Google Calendar to see upcoming meetings, <br />
                  get reminders, and join calls directly from Hintro.
                </p>
                <Button variant="outline">Start a Call</Button>
              </div>
            ) : (
              <div className="calls-list">
                {groupCallsByDate(calls).map(([dateStr, sessions]) => (
                  <div key={dateStr} className="date-group">
                    <h4 className="date-heading">{formatDateHeading(sessions[0].started_at)}</h4>
                    {sessions.map((call) => (
                      <CallRow
                        key={call._id}
                        initial={getInitial(call.client)}
                        title={call.description || 'Call Session'}
                        time={formatTime(call.started_at)}
                        aiInteractions={call.ai_interactions}
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="how-it-works">
            <h3 className="section-title">How it works</h3>
            <div className="how-it-works-grid">
              <div className="how-card">
                <span className="how-step">Step 1</span>
                <p className="how-desc">Connect your calendar or start a manual call.</p>
              </div>
              <div className="how-card">
                <span className="how-step">Step 2</span>
                <p className="how-desc">Hintro joins your meeting and provides real-time AI guidance.</p>
              </div>
              <div className="how-card">
                <span className="how-step">Step 3</span>
                <p className="how-desc">Review your call insights and AI summaries afterward.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Modal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Leaving already?"
      >
        <div className="logout-modal-content">
          <p>You can log back in anytime to continue your meetings with Hintro.</p>
          <div className="modal-actions">
            <Button variant="outline" onClick={() => setShowLogoutModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={logout}>Log out</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
