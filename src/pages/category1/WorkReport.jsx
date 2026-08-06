import { useState, useEffect } from 'react'
import Modal from '../../components/Modal'
import styles from './SubPage.module.css'

const TABS = ['周报', '月报', '学期总结', '年度述职']

export default function WorkReport() {
  const [tab, setTab] = useState('周报')
  const [docs, setDocs] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', tags: '' })
  const [editId, setEditId] = useState(null)

  const key = `counselor_workreport_${tab}`
  useEffect(() => {
    try { setDocs(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setDocs([]) }
  }, [key])

  const save = (newDocs) => { localStorage.setItem(key, JSON.stringify(newDocs)); setDocs(newDocs) }

  const filtered = docs.filter(d => d.title.toLowerCase().includes(search.toLowerCase())).sort((a, b) => b.updatedAt - a.updatedAt)

  const handleSave = () => {
    if (!form.title.trim()) return
    const now = Date.now()
    if (editId) {
      save(docs.map(d => d.id === editId ? { ...d, ...form, updatedAt: now } : d))
    } else {
      save([...docs, { id: 'wr_' + now, ...form, createdAt: now, updatedAt: now }])
    }
    setShowForm(false); setEditId(null); setForm({ title: '', content: '', tags: '' })
  }

  const openEdit = (doc) => { setEditId(doc.id); setForm({ title: doc.title, content: doc.content || '', tags: doc.tags || '' }); setShowForm(true) }
  const openCreate = () => { setEditId(null); setForm({ title: '', content: '', tags: '' }); setShowForm(true) }
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(docs.filter(d => d.id !== id)) }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📊 工作汇报（跨九大职责汇总）</h1>
      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          {TABS.map(t => <button key={t} className={`${styles.tab} ${tab === t ? styles.activeTab : ''}`} onClick={() => setTab(t)}>{t}</button>)}
        </div>
        <div className={styles.actions}>
          <input className={styles.search} placeholder="搜索..." value={search} onChange={e => setSearch(e.target.value)} />
          <button className={styles.btnPrimary} onClick={openCreate}>+ 新建{tab}</button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>📭<p>暂无{tab}记录</p></div>
      ) : (
        <div className={styles.list}>
          {filtered.map(d => (
            <div key={d.id} className={styles.card} onClick={() => openEdit(d)}>
              <div>
                <h3>{d.title}</h3>
                <span className={styles.meta}>{new Date(d.updatedAt).toLocaleDateString('zh-CN')}</span>
                {d.content && <p className={styles.preview}>{d.content.slice(0, 120)}</p>}
              </div>
              <div className={styles.cardBtns}>
                <button className={styles.btnSm} onClick={e => { e.stopPropagation(); openEdit(d) }}>编辑</button>
                <button className={styles.btnSmDanger} onClick={e => { e.stopPropagation(); handleDelete(d.id) }}>删除</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <Modal onClose={() => setShowForm(false)} title={editId ? '编辑' : '新建' + tab}>
          <div className={styles.form}>
            <label>标题 *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <label>标签</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
            <label>内容</label><textarea rows={10} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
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
