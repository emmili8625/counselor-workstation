import { useState, useEffect, useRef } from 'react'
import PrivacyBadge from '../../components/PrivacyBadge'
import styles from './Category2.module.css'

const STUDENT_HEADERS = ['姓名', '学号', '性别', '籍贯', '出生日期', '政治面貌', '专业', '班级', '手机号', '家长联系方式', '兴趣爱好', '特长', '是否重点关怀']

function generateTemplate() {
  return STUDENT_HEADERS.join(',') + '\n' + '张三,2024001,男,广东省广州市,2002-05-15,共青团员,生物工程,2024级生物工程1班,138****1234,139****5678,篮球/阅读,演讲,否'
}

export default function StudentAnalysis() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [talkRecords, setTalkRecords] = useState([])
  const fileRef = useRef(null)

  const key = 'counselor_students'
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
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = '学生信息模板.csv'; a.click()
    URL.revokeObjectURL(url)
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
        const row = { id: 'st_' + Date.now() + '_' + i, updatedAt: Date.now() }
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
    // 查找该学生的谈心谈话记录（模糊匹配姓名）
    const related = talkRecords.filter(r =>
      r.studentName && student['姓名'] && r.studentName.includes(student['姓名']) || student['姓名']?.includes(r.studentName)
    )
    setTalkRecords(related)
  }

  const maskPhone = (phone) => {
    if (!phone) return '-'
    const s = String(phone)
    return s.length > 7 ? s.slice(0, 3) + '****' + s.slice(-4) : s
  }

  return (
    <div className={styles.page}>
      <div className={styles.headerLine}>
        <h1>👥 班级学生数据分析</h1>
        <PrivacyBadge />
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}><div className={styles.statNum}>{students.length}</div><div className={styles.statLabel}>学生总数</div></div>
        <div className={styles.statCard}><div className={styles.statNum}>{students.filter(s => s['是否重点关怀'] === '是').length || 0}</div><div className={styles.statLabel} style={{ color: 'var(--color-danger)' }}>重点关怀学生</div></div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <input className={styles.search} placeholder="🔍 输入姓名、学号搜索..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 260 }} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={styles.btnOutline} onClick={handleDownloadTemplate}>📥 下载模板</button>
          <button className={styles.btnOutline} onClick={() => fileRef.current?.click()}>📤 上传数据</button>
          <input ref={fileRef} type="file" accept=".csv" onChange={handleUpload} style={{ display: 'none' }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 360px' : '1fr', gap: 20 }}>
        <div>
          {filtered.length === 0 ? (
            <div className={styles.uploadZone} onClick={handleDownloadTemplate}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>👥</div>
              <p style={{ fontWeight: 500 }}>还没有学生数据</p>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>下载模板 → 填写学生信息 → 上传 CSV</p>
            </div>
          ) : (
            <div className={styles.table}>
              <div className={styles.tableHeader}>
                <span style={{ flex: 1 }}>姓名</span><span style={{ flex: 1 }}>学号</span><span style={{ flex: 1 }}>专业/班级</span><span style={{ flex: 1 }}>籍贯</span><span style={{ flex: 1 }}>重点关怀</span>
              </div>
              {filtered.map(s => (
                <div key={s.id} className={styles.tableRow} onClick={() => handleSelect(s)} style={{ background: selected?.id === s.id ? 'var(--color-primary-lighter)' : undefined }}>
                  <span style={{ flex: 1 }}>{s['姓名'] || '-'}</span>
                  <span style={{ flex: 1 }}>{s['学号'] || '-'}</span>
                  <span style={{ flex: 1, fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s['专业'] || ''} {s['班级'] || ''}</span>
                  <span style={{ flex: 1 }}>{s['籍贯'] || '-'}</span>
                  <span style={{ flex: 1, color: s['是否重点关怀'] === '是' ? 'var(--color-danger)' : undefined, fontWeight: s['是否重点关怀'] === '是' ? 600 : undefined }}>{s['是否重点关怀'] || '否'}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {selected && (
          <div style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', padding: 20 }}>
            <h3 style={{ marginBottom: 14, fontSize: 16 }}>📋 {selected['姓名']} 详细信息</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
              {STUDENT_HEADERS.map(h => (
                <div key={h} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid var(--color-border)' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>{h}</span>
                  <span style={{ fontWeight: 500 }}>{h.includes('手机') || h.includes('联系方式') ? maskPhone(selected[h]) : (selected[h] || '-')}</span>
                </div>
              ))}
            </div>
            {talkRecords.length > 0 && (
              <div style={{ marginTop: 16 }}>
                <h4 style={{ fontSize: 14, marginBottom: 8 }}>💬 相关谈心谈话记录 ({talkRecords.length})</h4>
                {talkRecords.map(t => (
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
