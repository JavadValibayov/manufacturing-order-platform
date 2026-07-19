import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register, clearError } from '../store/authSlice';

export default function Register() {
  const [form, setForm] = useState({ username:'', email:'', password:'', first_name:'', last_name:'' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, registered } = useSelector(s => s.auth);

  useEffect(() => { if (registered) navigate('/login'); }, [registered, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const handleSubmit = (e) => { e.preventDefault(); dispatch(register(form)); };
  const set = (k) => (e) => setForm({...form, [k]: e.target.value});

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.logo}>⬡ FormNow</h1>
        <h2 style={styles.title}>Create Account</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {[['first_name','First Name'],['last_name','Last Name'],['username','Username'],
            ['email','Email']].map(([k,p]) => (
            <input key={k} style={styles.input} placeholder={p} value={form[k]} onChange={set(k)} required />
          ))}
          <input style={styles.input} type="password" placeholder="Password (min 8 chars)"
            value={form.password} onChange={set('password')} required />
          <button style={styles.button} disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
        </form>
        <p style={styles.link}>Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f0f4ff' },
  card: { background:'#fff', padding:'2.5rem', borderRadius:'12px', width:'360px', boxShadow:'0 4px 24px rgba(0,0,0,0.08)' },
  logo: { textAlign:'center', color:'#ff6b35', marginBottom:'0.5rem' },
  title: { textAlign:'center', marginBottom:'1.5rem', color:'#1a1a2e' },
  input: { width:'100%', padding:'0.75rem', marginBottom:'1rem', border:'1px solid #ddd', borderRadius:'8px', fontSize:'14px', boxSizing:'border-box' },
  button: { width:'100%', padding:'0.75rem', background:'#ff6b35', color:'#fff', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer', fontWeight:'600' },
  error: { background:'#fee', color:'#c00', padding:'0.75rem', borderRadius:'8px', marginBottom:'1rem', fontSize:'14px' },
  link: { textAlign:'center', marginTop:'1rem', fontSize:'14px' }
};
