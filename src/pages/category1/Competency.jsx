import { useState, useEffect } from 'react'
import Modal from '../../components/Modal'
import styles from './SubPage.module.css'

const TABS = [
  { key: 'contest', label: '辅导员素能大赛', sub: '备赛资料 / 赛事文件 / 成果记录 / 案例分析库' },
  { key: 'title', label: '职称评定', sub: '评审材料 / 述职报告 / 业绩汇总' },
  { key: 'research', label: '课题研究', sub: '课题申报书 / 论文草稿 / 研究资料' },
  { key: 'training', label: '培训学习', sub: '培训笔记 / 学习心得 / 证书归档' },
]

export default function Competency() {
  const [tab, setTab] = useState('contest')
  const [docs, setDocs] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', tags: '' })
  const [editId, setEditId] = useState(null)

  const key = `counselor_comp_${tab}`
  useEffect(() => { try { setDocs(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setDocs([]) } }, [key])
  const save = (newDocs) => { localStorage.setItem(key, JSON.stringify(newDocs)); setDocs(newDocs) }
  const filtered = docs.filter(d => d.title.includes(search)).sort((a, b) => b.updatedAt - a.updatedAt)
  const active = TABS.find(t => t.key === tab)

  const handleSave = () => {
    if (!form.title.trim()) return
    const now = Date.now()
    if (editId) save(docs.map(d => d.id === editId ? { ...d, ...form, updatedAt: now } : d))
    else save([...docs, { id: 'cp_' + now, ...form, createdAt: now, updatedAt: now }])
    setShowForm(false); setEditId(null); setForm({ title: '', content: '', tags: '' })
  }
  const openEdit = (d) => { setEditId(d.id); setForm({ title: d.title, content: d.content || '', tags: d.tags || '' }); setShowForm(true) }
  const openCreate = () => { setEditId(null); setForm({ title: '', content: '', tags: '' }); setShowForm(true) }
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(docs.filter(d => d.id !== id)) }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📈 素质能力与学习晋升</h1>
      <div className={styles.toolbar}>
        <div className={styles.tabs}>{TABS.map(t => <button key={t.key} className={`${styles.tab} ${tab === t.key ? styles.activeTab : ''}`} onClick={() => setTab(t.key)}>{t.label}</button>)}</div>
      </div>
      {active && <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px', padding: '10px 16px', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>包含：{active.sub}</div>}
      <div className={styles.actions} style={{ marginBottom: '16px' }}>
        <input className={styles.search} placeholder="搜索..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className={styles.btnPrimary} onClick={openCreate}>+ 新建文档</button>
      </div>
      {filtered.length === 0 ? <div className={styles.empty}>📭<p>暂无{active?.label}记录</p></div> : (
        <div className={styles.list}>{filtered.map(d => (
          <div key={d.id} className={styles.card} onClick={() => openEdit(d)}>
            <div><h3>{d.title}</h3><span className={styles.meta}>{new Date(d.updatedAt).toLocaleDateString('zh-CN')}</span>{d.content && <p className={styles.preview}>{d.content.slice(0, 120)}</p>}</div>
            <div className={styles.cardBtns}><button className={styles.btnSm} onClick={e => { e.stopPropagation(); openEdit(d) }}>编辑</button><button className={styles.btnSmDanger} onClick={e => { e.stopPropagation(); handleDelete(d.id) }}>删除</button></div>
          </div>
        ))}</div>
      )}
      {showForm && (<Modal onClose={() => setShowForm(false)} title={editId ? '编辑' : '新建文档'}><div className={styles.form}><label>标题 *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /><label>标签</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} /><label>内容</label><textarea rows={10} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} /><div className={styles.formBtns}><button className={styles.btnCancel} onClick={() => setShowForm(false)}>取消</button><button className={styles.btnPrimary} onClick={handleSave}>保存</button></div></div></Modal>)}
    </div>
  )
}
