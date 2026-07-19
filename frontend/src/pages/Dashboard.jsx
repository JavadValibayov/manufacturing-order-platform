import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchOrders, fetchStats } from '../store/ordersSlice';
import { logout } from '../store/authSlice';

const STATUS_COLORS = {
  pending:'#f59e0b', quoted:'#3b82f6', in_progress:'#8b5cf6', completed:'#10b981', cancelled:'#ef4444'
};

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items, stats, loading } = useSelector(s => s.orders);
  const auth = useSelector(s => s.auth);

  useEffect(() => { dispatch(fetchOrders()); dispatch(fetchStats()); }, [dispatch]);

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <span style={styles.logo}>⬡ FormNow</span>
        <div style={styles.navRight}>
          <Link to="/submit" style={styles.navBtn}>+ New Order</Link>
          <button style={styles.logoutBtn} onClick={() => dispatch(logout())}>Logout</button>
        </div>
      </nav>

      <div style={styles.content}>
        <h2 style={styles.heading}>Dashboard</h2>

        {stats && (
          <div style={styles.statsRow}>
            {[['Total Orders', stats.total, '#1a1a2e'],
              ['Pending', stats.pending, '#f59e0b'],
              ['In Progress', stats.in_progress, '#8b5cf6'],
              ['Completed', stats.completed, '#10b981']
            ].map(([label, val, color]) => (
              <div key={label} style={styles.statCard}>
                <div style={{...styles.statNum, color}}>{val}</div>
                <div style={styles.statLabel}>{label}</div>
              </div>
            ))}
          </div>
        )}

        <h3 style={styles.subheading}>Your Orders</h3>
        {loading ? <p>Loading...</p> : items.length === 0 ? (
          <div style={styles.empty}>
            <p>No orders yet.</p>
            <Link to="/submit" style={styles.emptyBtn}>Submit your first order →</Link>
          </div>
        ) : (
          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <span>Order</span><span>Material</span><span>Qty</span><span>Status</span><span>Date</span><span></span>
            </div>
            {items.map(order => (
              <div key={order.id} style={styles.tableRow}>
                <span style={styles.orderTitle}>#{order.id} {order.title}</span>
                <span>{order.material_display}</span>
                <span>{order.quantity}</span>
                <span style={{...styles.badge, background: STATUS_COLORS[order.status] + '22', color: STATUS_COLORS[order.status]}}>
                  {order.status_display}
                </span>
                <span style={styles.date}>{new Date(order.created_at).toLocaleDateString()}</span>
                <Link to={`/orders/${order.id}`} style={styles.viewBtn}>View</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight:'100vh', background:'#f0f4ff' },
  nav: { background:'#fff', padding:'1rem 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 1px 4px rgba(0,0,0,0.08)' },
  logo: { fontSize:'1.4rem', fontWeight:'700', color:'#ff6b35' },
  navRight: { display:'flex', gap:'1rem', alignItems:'center' },
  navBtn: { background:'#ff6b35', color:'#fff', padding:'0.5rem 1.2rem', borderRadius:'8px', textDecoration:'none', fontWeight:'600', fontSize:'14px' },
  logoutBtn: { background:'none', border:'1px solid #ddd', padding:'0.5rem 1rem', borderRadius:'8px', cursor:'pointer', fontSize:'14px' },
  content: { maxWidth:'900px', margin:'0 auto', padding:'2rem' },
  heading: { fontSize:'1.8rem', color:'#1a1a2e', marginBottom:'1.5rem' },
  subheading: { fontSize:'1.2rem', color:'#1a1a2e', margin:'2rem 0 1rem' },
  statsRow: { display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'1rem', marginBottom:'1rem' },
  statCard: { background:'#fff', padding:'1.2rem', borderRadius:'12px', textAlign:'center', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  statNum: { fontSize:'2rem', fontWeight:'700' },
  statLabel: { fontSize:'13px', color:'#666', marginTop:'4px' },
  table: { background:'#fff', borderRadius:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)', overflow:'hidden' },
  tableHeader: { display:'grid', gridTemplateColumns:'2fr 1fr 0.5fr 1fr 1fr 0.5fr', padding:'0.75rem 1.5rem', background:'#f8f9ff', fontSize:'13px', fontWeight:'600', color:'#666' },
  tableRow: { display:'grid', gridTemplateColumns:'2fr 1fr 0.5fr 1fr 1fr 0.5fr', padding:'1rem 1.5rem', borderTop:'1px solid #f0f0f0', alignItems:'center', fontSize:'14px' },
  orderTitle: { fontWeight:'500', color:'#1a1a2e' },
  badge: { padding:'4px 10px', borderRadius:'20px', fontSize:'12px', fontWeight:'600', display:'inline-block' },
  date: { color:'#999', fontSize:'13px' },
  viewBtn: { color:'#ff6b35', textDecoration:'none', fontWeight:'600', fontSize:'13px' },
  empty: { textAlign:'center', padding:'3rem', background:'#fff', borderRadius:'12px' },
  emptyBtn: { color:'#ff6b35', fontWeight:'600', textDecoration:'none' }
};
