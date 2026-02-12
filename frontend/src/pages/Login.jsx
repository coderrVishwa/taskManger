import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      return alert("Please fill all fields ⚠");
    }

    try {
      setLoading(true);

      const res = await API.post('/auth/login', { email, password });

      localStorage.setItem('token', res.data.token);

      alert("Login successful ✅");
      navigate('/dashboard');

    } catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Password"
          type="password"
          onChange={e => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={login} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={styles.text}>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    background: '#f5f5f5'
  },
  card: {
    background: '#fff',
    padding: 30,
    borderRadius: 10,
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    width: 320
  },
  title: {
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    width: '100%',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    border: '1px solid #ccc'
  },
  button: {
    width: '100%',
    padding: 10,
    background: '#222',
    color: '#fff',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer'
  },
  text: {
    marginTop: 15,
    textAlign: 'center'
  }
};
