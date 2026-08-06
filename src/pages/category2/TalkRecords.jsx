import { useState, useEffect } from 'react'
import PrivacyBadge from '../../components/PrivacyBadge'
import Modal from '../../components/Modal'
import styles from './Category2.module.css'

const RISK_LEVELS = { low: '🟢 低风险', medium: '🟡 中风险', high: '🟠 高风险', critical: '🔴 危重' }
const RISK_COLORS = { low: 'var(--color-success)', medium: 'var(--color-warning)', high: '#E67E22', critical: 'var(--color-danger)' }

export default function TalkRecords() {
  const [records, setRecords] = useState([])
  const [search, setSearch] = useState('')
  const [filterRisk, setFilterRisk] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState({ studentName: '', date: '', type: '常规谈话', riskLevel: 'low', tags: '', content: '' })

  const key = 'counselor_talk_records'
  useEffect(() => { try { setRecords(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setRecords([]) } }, [])
  const save = (newRecords) => { localStorage.setItem(key, JSON.stringify(newRecords)); setRecords(newRecords) }

  // 脱敏显示姓名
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

  const handleSave = () => {
    if (!form.studentName.trim()) return
    const now = Date.now()
    if (editId) save(records.map(r => r.id === editId ? { ...r, ...form, updatedAt: now } : r))
    else save([...records, { id: 'tr_' + now, ...form, createdAt: now, updatedAt: now }])
    setShowForm(false); setEditId(null)
    setForm({ studentName: '', date: '', type: '常规谈话', riskLevel: 'low', tags: '', content: '' })
  }

  const openEdit = (r) => { setEditId(r.id); setForm({ studentName: r.studentName, date: r.date, type: r.type, riskLevel: r.riskLevel, tags: r.tags || '', content: r.content || '' }); setShowForm(true) }
  const openCreate = () => { setEditId(null); setForm({ studentName: '', date: new Date().toISOString().slice(0, 10), type: '常规谈话', riskLevel: 'low', tags: '', content: '' }); setShowForm(true) }
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(records.filter(r => r.id !== id)) }

  return (
    <div className={styles.page}>
      <div className={styles.headerLine}>
        <h1>💬 谈心谈话记录统计</h1>
        <PrivacyBadge />
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}><div className={styles.statNum}>{stats.total}</div><div className={styles.statLabel}>总记录数</div></div>
        <div className={styles.statCard}><div className={styles.statNum} style={{ color: 'var(--color-danger)' }}>{stats.highRisk}</div><div className={styles.statLabel}>高风险学生</div></div>
        <div className={styles.statCard}><div className={styles.statNum}>{stats.thisMonth}</div><div className={styles.statLabel}>本月记录</div></div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <select value={filterRisk} onChange={e => setFilterRisk(e.target.value)} className={styles.select}>
            <option value="all">全部风险等级</option>
            <option value="low">🟢 低风险</option>
            <option value="medium">🟡 中风险</option>
            <option value="high">🟠 高风险</option>
            <option value="critical">🔴 危重</option>
          </select>
          <input className={styles.search} placeholder="搜索学生或标签..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className={styles.btnPrimary} onClick={openCreate}>+ 新增记录</button>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>📭<p>暂无谈心谈话记录</p></div>
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <span style={{ width: 80 }}>姓名</span><span style={{ width: 110 }}>日期</span><span style={{ width: 90 }}>类型</span><span style={{ width: 90 }}>风险等级</span><span>标签</span><span style={{ width: 100 }}>操作</span>
          </div>
          {filtered.map(r => (
            <div key={r.id} className={styles.tableRow} onClick={() => openEdit(r)}>
              <span style={{ width: 80 }}>{maskName(r.studentName)}</span>
              <span style={{ width: 110 }}>{r.date}</span>
              <span style={{ width: 90 }}>{r.type}</span>
              <span style={{ width: 90, color: RISK_COLORS[r.riskLevel], fontWeight: 500 }}>{RISK_LEVELS[r.riskLevel]}</span>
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
        <Modal onClose={() => setShowForm(false)} title={editId ? '编辑谈心谈话记录' : '新增谈心谈话记录'}>
          <div className={styles.form}>
            <label>学生姓名 *</label><input value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} />
            <label>日期</label><input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            <label>谈话类型</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className={styles.select}>
              <option>常规谈话</option><option>学业预警</option><option>心理关怀</option><option>违纪谈话</option><option>职业指导</option><option>其他</option>
            </select>
            <label>风险等级</label>
            <select value={form.riskLevel} onChange={e => setForm({ ...form, riskLevel: e.target.value })} className={styles.select}>
              <option value="low">🟢 低风险</option><option value="medium">🟡 中风险</option><option value="high">🟠 高风险</option><option value="critical">🔴 危重</option>
            </select>
            <label>标签</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="用逗号分隔" />
            <label>谈话内容</label><textarea rows={8} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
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
