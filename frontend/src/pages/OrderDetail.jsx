import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchOrderById } from '../store/ordersSlice';

const STATUS_STEPS = ['pending','quoted','in_progress','completed'];
const STATUS_COLORS = { pending:'#f59e0b', quoted:'#3b82f6', in_progress:'#8b5cf6', completed:'#10b981', cancelled:'#ef4444' };

export default function OrderDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current: order, loading } = useSelector(s => s.orders);

  useEffect(() => { dispatch(fetchOrderById(id)); }, [dispatch, id]);

  if (loading || !order) return <div style={styles.loading}>Loading order...</div>;

  const stepIdx = STATUS_STEPS.indexOf(order.status);

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <Link to="/dashboard" style={styles.logo}>⬡ FormNow</Link>
        <Link to="/dashboard" style={styles.back}>← Back to Dashboard</Link>
      </nav>
      <div style={styles.content}>
        <h2 style={styles.heading}>Order #{order.id}</h2>

        {/* Status Timeline */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Order Status</h3>
          <div style={styles.timeline}>
            {STATUS_STEPS.map((step, i) => (
              <div key={step} style={styles.timelineStep}>
                <div style={{...styles.timelineDot, background: i <= stepIdx ? STATUS_COLORS[order.status] : '#ddd'}} />
                <span style={{...styles.timelineLabel, color: i <= stepIdx ? '#1a1a2e' : '#999'}}>
                  {step.replace('_',' ')}
                </span>
                {i < STATUS_STEPS.length - 1 && (
                  <div style={{...styles.timelineLine, background: i < stepIdx ? STATUS_COLORS[order.status] : '#ddd'}} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Order Details */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Order Details</h3>
          <div style={styles.grid}>
            {[['Title', order.title], ['Material', order.material_display],
              ['Quantity', order.quantity], ['Submitted', new Date(order.created_at).toLocaleString()],
              ['Quote Price', order.quote_price ? `$${order.quote_price}` : 'Pending quote'],
              ['File', order.file ? '✓ File uploaded' : 'No file']
            ].map(([k,v]) => (
              <div key={k} style={styles.detailItem}>
                <span style={styles.detailLabel}>{k}</span>
                <span style={styles.detailValue}>{v}</span>
              </div>
            ))}
          </div>
          {order.description && (
            <div style={styles.description}>
              <span style={styles.detailLabel}>Description</span>
              <p style={styles.descText}>{order.description}</p>
            </div>
          )}
          {order.notes && (
            <div style={styles.description}>
              <span style={styles.detailLabel}>Notes from team</span>
              <p style={styles.descText}>{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight:'100vh', background:'#f0f4ff' },
  nav: { background:'#fff', padding:'1rem 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 1px 4px rgba(0,0,0,0.08)' },
  logo: { fontSize:'1.4rem', fontWeight:'700', color:'#ff6b35', textDecoration:'none' },
  back: { color:'#666', textDecoration:'none', fontSize:'14px' },
  content: { maxWidth:'700px', margin:'2rem auto', padding:'0 1rem' },
  heading: { fontSize:'1.8rem', color:'#1a1a2e', marginBottom:'1.5rem' },
  card: { background:'#fff', borderRadius:'12px', padding:'1.5rem', marginBottom:'1.5rem', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  cardTitle: { fontSize:'1rem', fontWeight:'700', color:'#1a1a2e', marginBottom:'1.2rem' },
  timeline: { display:'flex', alignItems:'center', gap:'0' },
  timelineStep: { display:'flex', flexDirection:'column', alignItems:'center', position:'relative', flex:1 },
  timelineDot: { width:'20px', height:'20px', borderRadius:'50%', marginBottom:'8px' },
  timelineLabel: { fontSize:'12px', textTransform:'capitalize', textAlign:'center' },
  timelineLine: { position:'absolute', top:'10px', left:'60%', width:'80%', height:'2px' },
  grid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' },
  detailItem: { display:'flex', flexDirection:'column', gap:'4px' },
  detailLabel: { fontSize:'12px', color:'#999', fontWeight:'600', textTransform:'uppercase' },
  detailValue: { fontSize:'15px', color:'#1a1a2e', fontWeight:'500' },
  description: { marginTop:'1rem' },
  descText: { fontSize:'14px', color:'#444', marginTop:'4px', lineHeight:'1.6' },
  loading: { textAlign:'center', padding:'4rem', color:'#666' }
};
