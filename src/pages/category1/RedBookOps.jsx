import { useState, useEffect } from 'react'
import Modal from '../../components/Modal'
import styles from './SubPage.module.css'

const TABS = [
  { key: 'topics', label: '选题库', sub: '辅导员日常 / 教育方法论 / 职场成长 / 生活方式' },
  { key: 'images', label: '图文素材', sub: '封面设计 / 配图 / 排版模板' },
  { key: 'video', label: '短视频脚本', sub: '脚本撰写 / 分镜设计 / 拍摄计划' },
  { key: 'analytics', label: '数据复盘', sub: '周度/月度数据 / 爆款分析 / 粉丝画像' },
  { key: 'shop', label: '店铺管理', sub: '商品上架 / 订单记录 / 客服话术 / 选品策略' },
]

export default function RedBookOps() {
  const [tab, setTab] = useState('topics')
  const [docs, setDocs] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', tags: '' })
  const [editId, setEditId] = useState(null)

  const key = `counselor_rb_${tab}`
  useEffect(() => { try { setDocs(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setDocs([]) } }, [key])
  const save = (newDocs) => { localStorage.setItem(key, JSON.stringify(newDocs)); setDocs(newDocs) }
  const filtered = docs.filter(d => d.title.includes(search)).sort((a, b) => b.updatedAt - a.updatedAt)
  const active = TABS.find(t => t.key === tab)

  const handleSave = () => {
    if (!form.title.trim()) return
    const now = Date.now()
    if (editId) save(docs.map(d => d.id === editId ? { ...d, ...form, updatedAt: now } : d))
    else save([...docs, { id: 'rb_' + now, ...form, createdAt: now, updatedAt: now }])
    setShowForm(false); setEditId(null); setForm({ title: '', content: '', tags: '' })
  }
  const openEdit = (d) => { setEditId(d.id); setForm({ title: d.title, content: d.content || '', tags: d.tags || '' }); setShowForm(true) }
  const openCreate = () => { setEditId(null); setForm({ title: '', content: '', tags: '' }); setShowForm(true) }
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(docs.filter(d => d.id !== id)) }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📱 小红书运营</h1>
      <div className={styles.toolbar}>
        <div className={styles.tabs} style={{ flexWrap: 'wrap' }}>{TABS.map(t => <button key={t.key} className={`${styles.tab} ${tab === t.key ? styles.activeTab : ''}`} onClick={() => setTab(t.key)}>{t.label}</button>)}</div>
      </div>
      {active && <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px', padding: '10px 16px', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)' }}>包含：{active.sub}</div>}
      <div className={styles.actions} style={{ marginBottom: '16px' }}>
        <input className={styles.search} placeholder="搜索..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className={styles.btnPrimary} onClick={openCreate}>+ 新建</button>
      </div>
      {filtered.length === 0 ? <div className={styles.empty}>📭<p>暂无{active?.label}内容</p></div> : (
        <div className={styles.list}>{filtered.map(d => (
          <div key={d.id} className={styles.card} onClick={() => openEdit(d)}>
            <div><h3>{d.title}</h3><span className={styles.meta}>{new Date(d.updatedAt).toLocaleDateString('zh-CN')}</span>{d.content && <p className={styles.preview}>{d.content.slice(0, 120)}</p>}</div>
            <div className={styles.cardBtns}><button className={styles.btnSm} onClick={e => { e.stopPropagation(); openEdit(d) }}>编辑</button><button className={styles.btnSmDanger} onClick={e => { e.stopPropagation(); handleDelete(d.id) }}>删除</button></div>
          </div>
        ))}</div>
      )}
      {showForm && (<Modal onClose={() => setShowForm(false)} title={editId ? '编辑' : '新建'}><div className={styles.form}><label>标题 *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /><label>标签</label><input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} /><label>内容</label><textarea rows={10} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} /><div className={styles.formBtns}><button className={styles.btnCancel} onClick={() => setShowForm(false)}>取消</button><button className={styles.btnPrimary} onClick={handleSave}>保存</button></div></div></Modal>)}
    </div>
  )
}
