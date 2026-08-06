import { useState, useEffect, useCallback } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import PrivacyBadge from '../../components/PrivacyBadge'
import Modal from '../../components/Modal'
import styles from './DocumentArchive.module.css'

const SUB_LABELS = {
  sub1: { '01': '主题班会方案与记录', '02': '班委选举与培养记录', '03': '学风建设方案', '04': '请假审批存根', '05': '心理排查记录', '06': '网络思政平台运营记录', '07': '突发事件处理记录', '08': '就业指导记录', '09': '发表论文' },
  sub2: { '01': '思政教育材料', '02': '团支部活动方案与记录', '03': '考勤汇总', '04': '奖助学金评定材料', '05': '谈心谈话记录', '06': '线上主题教育记录', '07': '应急预案', '08': '生涯规划辅导记录', '09': '课题立项与结题' },
  sub3: { '01': '学生思想动态调研', '02': '班级制度建设', '03': '学业预警记录', '04': '评优评先记录', '05': '心理危机干预记录', '06': '网络舆情引导材料', '07': '事件报告及跟进材料', '08': '就业数据追踪', '09': '调研报告' },
  sub4: { '01': '价值引领活动记录', '03': '学习经验交流会记录', '04': '宿舍管理记录', '05': '心理健康活动记录', '08': '创业指导材料', '09': '工作研究文章' },
  sub5: { '03': '学风督导材料', '04': '通知公告与家长信' },
}

function getStorageKey(categoryId, sub) {
  return `counselor_docs_${categoryId}${sub ? '_' + sub : ''}`
}

export default function DocumentArchive({ categoryId, title, sensitive = false }) {
  const { sub } = useParams()
  const [searchParams] = useSearchParams()
  const [documents, setDocuments] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingDoc, setEditingDoc] = useState(null)
  const [form, setForm] = useState({ title: '', content: '', tags: '' })

  const subLabel = sub ? SUB_LABELS[sub]?.[categoryId] || '' : ''
  const pageTitle = subLabel ? `${title} / ${subLabel}` : title

  useEffect(() => {
    const key = getStorageKey(categoryId, sub)
    try {
      const stored = localStorage.getItem(key)
      setDocuments(stored ? JSON.parse(stored) : [])
    } catch { setDocuments([]) }
  }, [categoryId, sub])

  const saveDocs = useCallback((docs) => {
    const key = getStorageKey(categoryId, sub)
    localStorage.setItem(key, JSON.stringify(docs))
    setDocuments(docs)
  }, [categoryId, sub])

  const filtered = documents.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    (d.tags || '').toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => b.updatedAt - a.updatedAt)

  const openCreate = () => {
    setEditingDoc(null)
    setForm({ title: '', content: '', tags: '' })
    setShowForm(true)
  }

  const openEdit = (doc) => {
    setEditingDoc(doc)
    setForm({ title: doc.title, content: doc.content || '', tags: doc.tags || '' })
    setShowForm(true)
  }

  const handleSave = () => {
    if (!form.title.trim()) return
    const now = Date.now()
    if (editingDoc) {
      saveDocs(documents.map(d => d.id === editingDoc.id
        ? { ...d, ...form, updatedAt: now }
        : d
      ))
    } else {
      saveDocs([...documents, {
        id: 'doc_' + now + '_' + Math.random().toString(36).slice(2, 6),
        ...form,
        createdAt: now,
        updatedAt: now,
        categoryId,
        sub: sub || '',
      }])
    }
    setShowForm(false)
  }

  const handleDelete = (id) => {
    if (!window.confirm('确定删除这篇文档吗？此操作不可恢复。')) return
    saveDocs(documents.filter(d => d.id !== id))
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{pageTitle}</h1>
          {sensitive && <PrivacyBadge />}
        </div>
        <div className={styles.actions}>
          <input
            className={styles.search}
            placeholder="搜索文档..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className={styles.btnPrimary} onClick={openCreate}>
            + 新建文档
          </button>
        </div>
      </div>

      {sensitive && (
        <div className={styles.sensitiveBanner}>
          ⚠️ 此目录材料<b>仅本地存储</b>，不得用于内容创作、不得联网、不得发布于任何社群平台。
        </div>
      )}

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📭</div>
          <p>{search ? '没有匹配的文档' : '还没有文档'}</p>
          <p className={styles.emptyHint}>
            {search ? '试试其他关键词' : '点击"新建文档"开始记录'}
          </p>
        </div>
      ) : (
        <div className={styles.docList}>
          {filtered.map(doc => (
            <div key={doc.id} className={styles.docCard} onClick={() => openEdit(doc)}>
              <div className={styles.docInfo}>
                <h3 className={styles.docTitle}>{doc.title}</h3>
                <div className={styles.docMeta}>
                  {doc.tags && <span className={styles.tag}>{doc.tags}</span>}
                  <span className={styles.date}>
                    {new Date(doc.updatedAt).toLocaleDateString('zh-CN')}
                  </span>
                </div>
                {doc.content && (
                  <p className={styles.docPreview}>
                    {doc.content.slice(0, 150)}{doc.content.length > 150 ? '...' : ''}
                  </p>
                )}
              </div>
              <div className={styles.docActions}>
                <button className={styles.btnSm} onClick={e => { e.stopPropagation(); openEdit(doc) }}>编辑</button>
                <button className={styles.btnSmDanger} onClick={e => { e.stopPropagation(); handleDelete(doc.id) }}>删除</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <Modal onClose={() => setShowForm(false)} title={editingDoc ? '编辑文档' : '新建文档'}>
          <div className={styles.form}>
            <label>标题 *</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="文档标题" />
            <label>标签</label>
            <input value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} placeholder="用逗号分隔标签" />
            <label>内容</label>
            <textarea
              value={form.content}
              onChange={e => setForm({ ...form, content: e.target.value })}
              placeholder="输入文档内容..."
              rows={10}
            />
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
