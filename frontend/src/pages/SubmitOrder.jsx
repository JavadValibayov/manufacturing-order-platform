import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { createOrder, clearSuccess } from '../store/ordersSlice';

const MATERIALS = [
  { value:'PLA', label:'PLA Plastic — Best for prototypes' },
  { value:'RESIN', label:'Standard Resin — High detail' },
  { value:'TOUGH_RESIN', label:'Tough Resin — Functional parts' },
  { value:'NYLON', label:'Nylon — Strong & flexible' },
  { value:'TPU', label:'Flexible TPU — Rubber-like' },
];

export default function SubmitOrder() {
  const [form, setForm] = useState({ title:'', description:'', material:'PLA', quantity:1 });
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success } = useSelector(s => s.orders);

  useEffect(() => { if (success) { dispatch(clearSuccess()); navigate('/dashboard'); } }, [success, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k,v]) => data.append(k, v));
    if (file) data.append('file', file);
    dispatch(createOrder(data));
  };

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <Link to="/dashboard" style={styles.logo}>⬡ FormNow</Link>
        <Link to="/dashboard" style={styles.back}>← Back to Dashboard</Link>
      </nav>
      <div style={styles.content}>
        <h2 style={styles.heading}>Submit New Order</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Part Name / Title</label>
          <input style={styles.input} placeholder="e.g. Prototype Bracket v2"
            value={form.title} onChange={e => setForm({...form, title:e.target.value})} required />

          <label style={styles.label}>Description</label>
          <textarea style={styles.textarea} placeholder="Describe your part, intended use, tolerances..."
            value={form.description} onChange={e => setForm({...form, description:e.target.value})} rows={3} />

          <label style={styles.label}>Material</label>
          <select style={styles.input} value={form.material} onChange={e => setForm({...form, material:e.target.value})}>
            {MATERIALS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
          </select>

          <label style={styles.label}>Quantity</label>
          <input style={styles.input} type="number" min="1" max="1000"
            value={form.quantity} onChange={e => setForm({...form, quantity:e.target.value})} required />

          <label style={styles.label}>Upload File (STL, OBJ, or 3MF)</label>
          <div style={styles.fileBox}>
            <input type="file" accept=".stl,.obj,.3mf,.step"
              onChange={e => setFile(e.target.files[0])} style={{fontSize:'14px'}} />
            {file && <span style={styles.fileName}>✓ {file.name}</span>}
          </div>

          <button style={styles.button} disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Order for Quote →'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight:'100vh', background:'#f0f4ff' },
  nav: { background:'#fff', padding:'1rem 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 1px 4px rgba(0,0,0,0.08)' },
  logo: { fontSize:'1.4rem', fontWeight:'700', color:'#ff6b35', textDecoration:'none' },
  back: { color:'#666', textDecoration:'none', fontSize:'14px' },
  content: { maxWidth:'600px', margin:'2rem auto', padding:'0 1rem' },
  heading: { fontSize:'1.8rem', color:'#1a1a2e', marginBottom:'1.5rem' },
  form: { background:'#fff', padding:'2rem', borderRadius:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  label: { display:'block', fontSize:'13px', fontWeight:'600', color:'#444', marginBottom:'6px' },
  input: { width:'100%', padding:'0.75rem', marginBottom:'1.2rem', border:'1px solid #ddd', borderRadius:'8px', fontSize:'14px', boxSizing:'border-box' },
  textarea: { width:'100%', padding:'0.75rem', marginBottom:'1.2rem', border:'1px solid #ddd', borderRadius:'8px', fontSize:'14px', boxSizing:'border-box', resize:'vertical' },
  fileBox: { border:'2px dashed #ddd', borderRadius:'8px', padding:'1rem', marginBottom:'1.5rem' },
  fileName: { display:'block', marginTop:'8px', fontSize:'13px', color:'#10b981', fontWeight:'600' },
  button: { width:'100%', padding:'0.9rem', background:'#ff6b35', color:'#fff', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer', fontWeight:'600' },
  error: { background:'#fee', color:'#c00', padding:'0.75rem', borderRadius:'8px', marginBottom:'1rem', fontSize:'14px' }
};
