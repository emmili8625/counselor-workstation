import { useState, useEffect } from 'react'
import PrivacyBadge from '../../components/PrivacyBadge'
import Modal from '../../components/Modal'
import styles from './Category2.module.css'

const RISK_LEVELS = { none: '⚪ 无', low: '🟢 低风险', medium: '🟡 中风险', high: '🟠 高风险', critical: '🔴 危重' }
const RISK_COLORS = { none: 'var(--color-text-muted)', low: 'var(--color-success)', medium: 'var(--color-warning)', high: '#E67E22', critical: 'var(--color-danger)' }
const MOODS = ['平稳', '焦虑', '低落', '积极', '愤怒', '其他']
const TALK_TYPES = ['日常谈心', '学业预警', '心理关怀', '违纪谈话', '就业指导', '危机干预', '其他']
const INITIAL_FORM = { studentName: '', date: '', type: '日常谈心', mood: '平稳', riskLevel: 'none', tags: '', content: '', followUp: '' }

export default function TalkRecords() {
  const [records, setRecords] = useState([])
  const [search, setSearch] = useState('')
  const [filterRisk, setFilterRisk] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState({ ...INITIAL_FORM })

  const key = 'counselor_talk_records'
  useEffect(() => { try { setRecords(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setRecords([]) } }, [])
  const save = (newRecords) => { localStorage.setItem(key, JSON.stringify(newRecords)); setRecords(newRecords) }

  const maskName = (name) => name ? name[0] + '*' + (name.length > 2 ? '*' : '') : '***'

  const filtered = records
    .filter(r => (filterRisk === 'all' || r.riskLevel === filterRisk))
    .filter(r => r.studentName.includes(search) || (r.tags || '').includes(search) || (r.content || '').includes(search))
    .sort((a, b) => b.updatedAt - a.updatedAt)

  const stats = {
    total: records.length,
    highRisk: records.filter(r => r.riskLevel === 'high' || r.riskLevel === 'critical').length,
    thisMonth: records.filter(r => {
      const d = new Date(r.updatedAt); const now = new Date()
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    }).length,
  }

  // 最近12个月趋势
  const monthlyData = []
  for (let i = 11; i >= 0; i--) {
    const d = new Date(); d.setMonth(d.getMonth() - i)
    const ym = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0')
    monthlyData.push({ month: ym, count: records.filter(r => (r.date || '').startsWith(ym)).length })
  }
  const maxMonthly = Math.max(...monthlyData.map(m => m.count), 1)

  // 类型分布
  const typeDist = {}
  records.forEach(r => { const t = r.type || '其他'; typeDist[t] = (typeDist[t] || 0) + 1 })
  const typeColors = { '日常谈心': '#6B8E4E', '学业预警': '#D4A017', '心理关怀': '#C0392B', '违纪谈话': '#E67E22', '就业指导': '#5B7F95', '危机干预': '#C0392B', '其他': '#8B7355' }

  const handleSave = () => {
    if (!form.studentName.trim()) return
    const now = Date.now()
    if (editId) save(records.map(r => r.id === editId ? { ...r, ...form, updatedAt: now } : r))
    else save([...records, { id: 'tr_' + now, ...form, createdAt: now, updatedAt: now }])
    setShowForm(false); setEditId(null)
    setForm({ ...INITIAL_FORM })
  }

  const openEdit = (r) => { setEditId(r.id); setForm({ studentName: r.studentName, date: r.date || '', type: r.type || '日常谈心', mood: r.mood || '平稳', riskLevel: r.riskLevel || 'none', tags: r.tags || '', content: r.content || '', followUp: r.followUp || '' }); setShowForm(true) }
  const openCreate = () => { setEditId(null); setForm({ ...INITIAL_FORM, date: new Date().toISOString().slice(0, 10) }); setShowForm(true) }
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(records.filter(r => r.id !== id)) }

  return (
    <div className={styles.page}>
      <div className={styles.headerLine}>
        <h1>💬 学生谈心谈话记录统计</h1>
        <PrivacyBadge />
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}><div className={styles.statNum}>{stats.total}</div><div className={styles.statLabel}>总记录数</div></div>
        <div className={styles.statCard}><div className={styles.statNum} style={{ color: 'var(--color-danger)' }}>{stats.highRisk}</div><div className={styles.statLabel}>高风险学生</div></div>
        <div className={styles.statCard}><div className={styles.statNum}>{stats.thisMonth}</div><div className={styles.statLabel}>本月记录</div></div>
      </div>

      {/* 图表区域 — 参考截图6/7 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>📈 近12个月谈话趋势</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 120 }}>
            {monthlyData.map(m => (
              <div key={m.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: 'var(--color-text-muted)', marginBottom: 2 }}>{m.count}</span>
                <div style={{ width: '100%', height: `${Math.max(m.count / maxMonthly * 100, 4)}%`, background: 'var(--color-primary)', borderRadius: '3px 3px 0 0', opacity: 0.7 }} />
                <span style={{ fontSize: 9, color: 'var(--color-text-muted)', marginTop: 4, transform: 'rotate(-45deg)', whiteSpace: 'nowrap' }}>{m.month.slice(2)}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>📊 谈话类型占比</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {Object.entries(typeDist).map(([type, count]) => (
              <span key={type} style={{
                fontSize: 12, padding: '4px 10px', borderRadius: 12,
                background: (typeColors[type] || '#8B7355') + '18',
                color: typeColors[type] || '#8B7355', fontWeight: 500
              }}>
                {type}: {count}
              </span>
            ))}
            {Object.keys(typeDist).length === 0 && <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>暂无数据</span>}
          </div>
        </div>
      </div>

      {/* 重点关注学生 — 参考截图7 */}
      {stats.highRisk > 0 && (
        <div style={{ background: 'var(--color-danger-bg)', border: '1px solid rgba(192,57,43,0.15)', borderRadius: 'var(--radius)', padding: 14, marginBottom: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-danger)', marginBottom: 8 }}>⚠️ 重点关注学生（近 20 条高风险记录）</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {records.filter(r => r.riskLevel === 'high' || r.riskLevel === 'critical').slice(0, 20).map(r => (
              <div key={r.id} style={{ fontSize: 12, display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-secondary)' }}>
                <span>{maskName(r.studentName)}</span>
                <span>{r.date}</span>
                <span>{r.tags}</span>
                <span style={{ fontWeight: 500, color: RISK_COLORS[r.riskLevel] }}>{RISK_LEVELS[r.riskLevel]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <select value={filterRisk} onChange={e => setFilterRisk(e.target.value)} className={styles.select}>
            <option value="all">全部风险等级</option>
            <option value="none">⚪ 无</option>
            <option value="low">🟢 低风险</option>
            <option value="medium">🟡 中风险</option>
            <option value="high">🟠 高风险</option>
            <option value="critical">🔴 危重</option>
          </select>
          <input className={styles.search} placeholder="搜索学生或标签..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className={styles.btnPrimary} onClick={openCreate}>+ 新增谈心谈话</button>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>📭<p>暂无谈心谈话记录</p></div>
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <span style={{ width: 60 }}>姓名</span><span style={{ width: 100 }}>日期</span><span style={{ width: 80 }}>类型</span><span style={{ width: 60 }}>情绪</span><span style={{ width: 80 }}>风险等级</span><span>标签</span><span style={{ width: 100 }}>操作</span>
          </div>
          {filtered.map(r => (
            <div key={r.id} className={styles.tableRow} onClick={() => openEdit(r)}>
              <span style={{ width: 60 }}>{maskName(r.studentName)}</span>
              <span style={{ width: 100 }}>{r.date}</span>
              <span style={{ width: 80 }}>{r.type}</span>
              <span style={{ width: 60 }}>{r.mood || '-'}</span>
              <span style={{ width: 80, color: RISK_COLORS[r.riskLevel] || 'var(--color-text-muted)', fontWeight: 500 }}>{RISK_LEVELS[r.riskLevel] || '⚪ 无'}</span>
              <span className={styles.tags}>{r.tags}</span>
              <span style={{ width: 100 }}>
                <button className={styles.btnSm} onClick={e => { e.stopPropagation(); openEdit(r) }}>编辑</button>
                <button className={styles.btnSmDanger} onClick={e => { e.stopPropagation(); handleDelete(r.id) }}>删除</button>
              </span>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <Modal onClose={() => setShowForm(false)} title={editId ? '编辑谈心谈话' : '新增谈心谈话'}>
          <div className={styles.form}>
            <label>学生 *</label>
            <input value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} placeholder="输入学生姓名" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label>谈话日期</label>
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
              <div>
                <label>谈话类型</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className={styles.select} style={{ width: '100%' }}>
                  {TALK_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <label>情绪状态</label>
                <select value={form.mood} onChange={e => setForm({ ...form, mood: e.target.value })} className={styles.select} style={{ width: '100%' }}>
                  {MOODS.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label>风险等级</label>
                <select value={form.riskLevel} onChange={e => setForm({ ...form, riskLevel: e.target.value })} className={styles.select} style={{ width: '100%' }}>
                  <option value="none">⚪ 无</option>
                  <option value="low">🟢 低风险</option>
                  <option value="medium">🟡 中风险</option>
                  <option value="high">🟠 高风险</option>
                  <option value="critical">🔴 危重</option>
                </select>
              </div>
            </div>
            <label>标签</label>
            <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="用逗号分隔" />
            <label>谈话内容</label>
            <textarea rows={5} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="记录谈话要点..." />
            <label>跟进措施</label>
            <input value={form.followUp} onChange={e => setForm({ ...form, followUp: e.target.value })} placeholder="如: 联系家长、转介心理中心、定期回访" />
            <div className={styles.formBtns}>
              <button className={styles.btnCancel} onClick={() => setShowForm(false)}>取消</button>
              <button className={styles.btnPrimary} onClick={handleSave}>保存</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
