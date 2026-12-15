import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ShieldCheck, ArrowRight, Compass, Loader2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import './Admin.css';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { loginAdmin } = useData();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await loginAdmin(username, password);
            if (res && res.success) {
                navigate('/admin');
            } else {
                setError(res?.message || 'Invalid username or password');
            }
        } catch (err) {
            setError('Login error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-card">
                <div className="admin-login-header">
                    <div className="admin-logo-badge">
                        <Compass className="spin-slow" size={32} color="#0d9488" />
                    </div>
                    <h2>WorldNest Admin Panel</h2>
                    <p>Enter your management credentials to access the console</p>
                </div>

                {error && (
                    <div className="admin-alert error">
                        <span>⚠️ {error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="admin-login-form">
                    <div className="form-group">
                        <label>Username</label>
                        <div className="input-with-icon">
                            <User size={18} className="input-icon" />
                            <input
                                type="text"
                                placeholder="Enter admin username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="admin-btn primary full-width" disabled={loading}>
                        {loading ? (
                            <span>Logging in...</span>
                        ) : (
                            <>
                                <span>Login to Admin Console</span>
                                <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <div className="admin-login-footer">
                    <div className="credentials-hint">
                        <ShieldCheck size={16} />
                        <span>Default Login: <strong>admin</strong> / <strong>admin123</strong></span>
                    </div>
                    <a href="/" className="back-link">← Back to Public Website</a>
                </div>
            </div>
        </div>
    );
}
