import { useState, useEffect, useRef } from 'react'
import PrivacyBadge from '../../components/PrivacyBadge'
import styles from './Category2.module.css'

// 匹配黄老师实际学生名单的列
const CSV_COLUMNS = [
  { key: 'XM', label: '姓名' },
  { key: 'XBMC', label: '性别' },
  { key: 'ZYMC', label: '专业' },
  { key: 'XQMC', label: '考区/籍贯' },
  { key: 'CSRQD', label: '出生日期' },
  { key: 'MZMC', label: '民族' },
  { key: 'ZMMC', label: '政治面貌' },
  { key: 'ZSBKSLBMC', label: '应届/往届' },
  { key: 'PCMC', label: '批次' },
  { key: 'BYYX', label: '毕业院校' },
  { key: 'BYZY', label: '毕业专业' },
  { key: 'SJR', label: '手机号' },
  { key: 'YDDH', label: '移动电话' },
  { key: 'LXR', label: '联系人' },
]

const DISPLAY_COLS = ['XM', 'ZYMC', 'XQMC', 'ZMMC', 'PCMC']

function generateTemplate() {
  return (
    CSV_COLUMNS.map(c => c.key).join(',') + '\n' +
    '张三,男,药物制剂,广州花都,2005-03-15,汉族,共青团员,应届毕业生,普通批,广东食品药品职业学院,药物制剂技术,138****1234,139****5678,张父'
  )
}

export default function StudentAnalysis() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [talkRecords, setTalkRecords] = useState([])
  const [relatedTalks, setRelatedTalks] = useState([])
  const fileRef = useRef(null)

  const key = 'counselor_students_v2'
  const talkKey = 'counselor_talk_records'

  useEffect(() => {
    try { setStudents(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setStudents([]) }
    try { setTalkRecords(JSON.parse(localStorage.getItem(talkKey) || '[]')) } catch { setTalkRecords([]) }
  }, [])

  const save = (data) => { localStorage.setItem(key, JSON.stringify(data)); setStudents(data) }

  const filtered = students.filter(s =>
    Object.values(s).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  )

  const handleDownloadTemplate = () => {
    const blob = new Blob(['﻿' + generateTemplate()], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob)
    a.download = '学生信息模板.csv'; a.click(); URL.revokeObjectURL(a.href)
  }

  const handleUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target.result
      const lines = text.split('\n').filter(l => l.trim())
      if (lines.length < 2) { alert('文件格式不正确'); return }
      const headers = lines[0].split(',').map(h => h.trim().replace(/^﻿/, ''))
      const data = lines.slice(1).map((line, i) => {
        const values = line.split(',')
        const row = { id: 'st_' + Date.now() + '_' + i }
        headers.forEach((h, idx) => { row[h] = (values[idx] || '').trim() })
        return row
      })
      save([...students, ...data])
      alert(`成功导入 ${data.length} 条学生信息`)
    }
    reader.readAsText(file, 'UTF-8')
    e.target.value = ''
  }

  const handleSelect = (student) => {
    setSelected(student)
    const name = student['XM']
    if (name) {
      setRelatedTalks(talkRecords.filter(r =>
        r.studentName && (r.studentName.includes(name) || name.includes(r.studentName))
      ))
    } else {
      setRelatedTalks([])
    }
  }

  const maskPhone = (phone) => {
    if (!phone) return '-'
    const s = String(phone)
    return s.length > 7 ? s.slice(0, 3) + '****' + s.slice(-4) : s
  }

  const handleClearData = () => {
    if (!window.confirm('确定清空所有学生数据？此操作不可恢复。')) return
    save([]); setSelected(null)
  }

  // 统计
  const majorCounts = {}
  students.forEach(s => { const m = s['ZYMC'] || '未知'; majorCounts[m] = (majorCounts[m] || 0) + 1 })

  return (
    <div className={styles.page}>
      <div className={styles.headerLine}>
        <h1>👥 班级学生数据分析</h1>
        <PrivacyBadge />
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statNum}>{students.length}</div>
          <div className={styles.statLabel}>已导入学生</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNum}>{Object.keys(majorCounts).length}</div>
          <div className={styles.statLabel}>专业数</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNum}>{students.filter(s => s['ZMMC'] === '中共党员' || s['ZMMC'] === '中共预备党员').length || 0}</div>
          <div className={styles.statLabel}>党员（含预备）</div>
        </div>
      </div>

      {students.length > 0 && Object.keys(majorCounts).length > 0 && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          {Object.entries(majorCounts).map(([m, c]) => (
            <span key={m} style={{ fontSize: 12, padding: '4px 10px', background: 'var(--color-primary-lighter)', color: 'var(--color-primary)', borderRadius: 12, fontWeight: 500 }}>
              {m}: {c}人
            </span>
          ))}
        </div>
      )}

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <input className={styles.search} placeholder="🔍 输入姓名、专业、籍贯搜索..." value={search}
            onChange={e => setSearch(e.target.value)} style={{ width: 260 }} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={styles.btnOutline} onClick={handleDownloadTemplate}>📥 下载模板</button>
          <button className={styles.btnOutline} onClick={() => fileRef.current?.click()}>📤 上传 CSV</button>
          <input ref={fileRef} type="file" accept=".csv" onChange={handleUpload} style={{ display: 'none' }} />
          {students.length > 0 && <button className={styles.btnSmDanger} onClick={handleClearData}>清空</button>}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: 20 }}>
        <div>
          {filtered.length === 0 ? (
            <div className={styles.uploadZone} onClick={handleDownloadTemplate}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>👥</div>
              <p style={{ fontWeight: 500 }}>{students.length === 0 ? '还没有学生数据' : '没有匹配的学生'}</p>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>
                {students.length === 0
                  ? '点击下载模板 → 使用你的【开心果】学生名单 CSV → 上传'
                  : '试试其他关键词'}
              </p>
            </div>
          ) : (
            <div className={styles.table} style={{ overflowX: 'auto' }}>
              <div className={styles.tableHeader} style={{ minWidth: 600 }}>
                {DISPLAY_COLS.map(col => {
                  const c = CSV_COLUMNS.find(cc => cc.key === col)
                  return <span key={col} style={{ flex: 1, minWidth: 70 }}>{c?.label || col}</span>
                })}
              </div>
              {filtered.map(s => (
                <div key={s.id} className={styles.tableRow} onClick={() => handleSelect(s)}
                  style={{
                    minWidth: 600,
                    background: selected?.id === s.id ? 'var(--color-primary-lighter)' : undefined
                  }}>
                  {DISPLAY_COLS.map(col => (
                    <span key={col} style={{ flex: 1, minWidth: 70, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13 }}>
                      {s[col] || '-'}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {selected && (
          <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', padding: 20, maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: 14, fontSize: 16 }}>📋 {selected['XM']} 详细信息</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
              {CSV_COLUMNS.map(c => {
                const val = selected[c.key]
                const display = (c.key === 'SJR' || c.key === 'YDDH') ? maskPhone(val) : (val || '-')
                return (
                  <div key={c.key} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--color-border)' }}>
                    <span style={{ color: 'var(--color-text-secondary)', flexShrink: 0 }}>{c.label}</span>
                    <span style={{ fontWeight: 500, textAlign: 'right', marginLeft: 12 }}>{display}</span>
                  </div>
                )
              })}
            </div>
            {relatedTalks.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <h4 style={{ fontSize: 14, marginBottom: 8 }}>💬 相关谈心谈话 ({relatedTalks.length})</h4>
                {relatedTalks.map(t => (
                  <div key={t.id} style={{ fontSize: 12, padding: 6, background: 'var(--color-bg)', borderRadius: 6, marginBottom: 4 }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>{t.date}</span> — {t.type} — <span style={{ fontWeight: 500 }}>{t.tags}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
