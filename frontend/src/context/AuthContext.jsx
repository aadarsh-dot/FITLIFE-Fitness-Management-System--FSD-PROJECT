import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const API = '/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    workouts: 0,
    calories: 0,
    weight: 0,
    streak: 0,
    height: 0,
  });

  // Load user from localStorage on mount (session persistence)
  useEffect(() => {
    const storedUser = localStorage.getItem('gym_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        // Fetch latest stats from MongoDB
        fetchStats(parsedUser._id);
      } catch {
        localStorage.removeItem('gym_user');
      }
    }
    setLoading(false);
  }, []);

  // ─── Helpers ───────────────────────────────────────────────────────────────

  const fetchStats = async (userId) => {
    try {
      const res = await fetch(`${API}/stats/${userId}`);
      if (res.ok) {
        const data = await res.json();
        setStats({
          workouts: data.workouts ?? 0,
          calories: data.calories ?? 0,
          weight: data.weight ?? 0,
          streak: data.streak ?? 0,
          height: data.height ?? 0,
        });
      }
    } catch (err) {
      console.error('fetchStats error:', err);
    }
  };

  // ─── Auth Actions ──────────────────────────────────────────────────────────

  const login = async (username, password) => {
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || 'Login failed.' };

      setUser(data.user);
      localStorage.setItem('gym_user', JSON.stringify(data.user));
      await fetchStats(data.user._id);
      return { success: true, user: data.user };
    } catch (err) {
      return { success: false, error: 'Network error. Is the server running?' };
    }
  };

  const register = async (formData) => {
    try {
      const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) return { success: false, error: data.error || 'Registration failed.' };

      setUser(data.user);
      localStorage.setItem('gym_user', JSON.stringify(data.user));
      // New user gets default stats (already created server-side)
      setStats({ workouts: 0, calories: 0, weight: 0, streak: 0, height: 0 });
      return { success: true, user: data.user };
    } catch (err) {
      return { success: false, error: 'Network error. Is the server running?' };
    }
  };

  const logout = () => {
    setUser(null);
    setStats({ workouts: 0, calories: 0, weight: 0, streak: 0, height: 0 });
    localStorage.removeItem('gym_user');
  };

  // ─── Stats Actions ─────────────────────────────────────────────────────────

  const updateStats = async (newStats) => {
    if (!user?._id) return;
    // Optimistic update
    setStats((prev) => ({ ...prev, ...newStats }));
    try {
      await fetch(`${API}/stats/${user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStats),
      });
    } catch (err) {
      console.error('updateStats error:', err);
    }
  };

  const resetStats = async () => {
    if (!user?._id) return;
    const empty = { workouts: 0, calories: 0, weight: 0, streak: 0, height: 0 };
    setStats(empty);
    try {
      await fetch(`${API}/stats/${user._id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('resetStats error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, stats, updateStats, resetStats, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
