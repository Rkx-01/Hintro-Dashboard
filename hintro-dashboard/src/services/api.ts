import type { UserProfile, DashboardData, CallStats, CallHistoryResponse } from '../types/api';

const BASE_URL = 'https://mock-backend-hintro.vercel.app/api';

const fetchWithAuth = async <T>(endpoint: string, userId: string): Promise<T> => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      'x-user-id': userId,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

export const apiService = {
  getProfile: (userId: string) => fetchWithAuth<UserProfile>('/auth/profile', userId),
  getDashboard: (userId: string) => fetchWithAuth<DashboardData>('/auth/dashboard', userId),
  getStats: (userId: string) => fetchWithAuth<CallStats>('/call-sessions/stats', userId),
  getCallHistory: (userId: string, limit: number = 10) =>
    fetchWithAuth<CallHistoryResponse>(`/call-sessions?limit=${limit}`, userId),
};
