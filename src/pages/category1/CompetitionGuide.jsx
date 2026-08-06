import { useState, useEffect } from 'react'
import Modal from '../../components/Modal'
import styles from './SubPage.module.css'

const CATEGORIES = [
  { key: 'innovation', label: '创新创业类', items: '互联网+ / 挑战杯 / 三创赛 / 学创杯 / 创青春 / CAN' },
  { key: 'career', label: '职业规划与就业类', items: '职业规划大赛 / 正大杯' },
  { key: 'social', label: '社会实践与志愿服务类', items: '三下乡返家乡 / 西部计划 / 志愿服务项目大赛' },
  { key: 'culture', label: '文化艺术类', items: '中华经典诵写讲 / 大学生艺术展演 / 心理情景剧 / 外研社国才杯' },
  { key: 'academic', label: '学术科技类', items: '数学建模 / 市调大赛 / 广告艺术 / 节能减排' },
  { key: 'ideology', label: '思政与理论类', items: '讲思政课 / 微电影 / 网络文化节' },
]

export default function CompetitionGuide() {
  const [activeCat, setActiveCat] = useState('innovation')
  const [docs, setDocs] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', tags: '' })
  const [editId, setEditId] = useState(null)

  const key = `counselor_comp_${activeCat}`
  useEffect(() => { try { setDocs(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setDocs([]) } }, [key])
  const save = (newDocs) => { localStorage.setItem(key, JSON.stringify(newDocs)); setDocs(newDocs) }
  const filtered = docs.filter(d => d.title.includes(search)).sort((a, b) => b.updatedAt - a.updatedAt)

  const handleSave = () => {
    if (!form.title.trim()) return
    const now = Date.now()
    if (editId) save(docs.map(d => d.id === editId ? { ...d, ...form, updatedAt: now } : d))
    else save([...docs, { id: 'cg_' + now, ...form, createdAt: now, updatedAt: now }])
    setShowForm(false); setEditId(null); setForm({ title: '', content: '', tags: '' })
  }
  const openEdit = (d) => { setEditId(d.id); setForm({ title: d.title, content: d.content || '', tags: d.tags || '' }); setShowForm(true) }
  const openCreate = () => { setEditId(null); setForm({ title: '', content: '', tags: '' }); setShowForm(true) }
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(docs.filter(d => d.id !== id)) }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>🏆 竞赛指导</h1>
      <div className={styles.toolbar}>
        <div className={styles.tabs} style={{ flexWrap: 'wrap' }}>
          {CATEGORIES.map(c => <button key={c.key} className={`${styles.tab} ${activeCat === c.key ? styles.activeTab : ''}`} onClick={() => setActiveCat(c.key)}>{c.label}</button>)}
        </div>
      </div>
      <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px', padding: '10px 16px', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>
        包含赛事：{CATEGORIES.find(c => c.key === activeCat)?.items}
      </div>
      <div className={styles.actions} style={{ marginBottom: '16px' }}>
        <input className={styles.search} placeholder="搜索..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className={styles.btnPrimary} onClick={openCreate}>+ 新建记录</button>
      </div>
      {filtered.length === 0 ? <div className={styles.empty}>📭<p>暂无记录</p></div> : (
        <div className={styles.list}>{filtered.map(d => (
          <div key={d.id} className={styles.card} onClick={() => openEdit(d)}>
            <div><h3>{d.title}</h3><span className={styles.meta}>{new Date(d.updatedAt).toLocaleDateString('zh-CN')}</span>{d.content && <p className={styles.preview}>{d.content.slice(0, 120)}</p>}</div>
            <div className={styles.cardBtns}><button className={styles.btnSm} onClick={e => { e.stopPropagation(); openEdit(d) }}>编辑</button><button className={styles.btnSmDanger} onClick={e => { e.stopPropagation(); handleDelete(d.id) }}>删除</button></div>
          </div>
        ))}</div>
      )}
      {showForm && (<Modal onClose={() => setShowForm(false)} title={editId ? '编辑' : '新建记录'}><div className={styles.form}><label>标题 *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /><label>标签</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} /><label>内容</label><textarea rows={10} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} /><div className={styles.formBtns}><button className={styles.btnCancel} onClick={() => setShowForm(false)}>取消</button><button className={styles.btnPrimary} onClick={handleSave}>保存</button></div></div></Modal>)}
    </div>
  )
}
