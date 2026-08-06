import { useState, useEffect, useRef } from 'react'
import PrivacyBadge from '../../components/PrivacyBadge'
import styles from './Category2.module.css'

const EMPLOYMENT_HEADERS = ['姓名', '学号', '性别', '专业', '就业单位', '职位', '签约日期', '单位性质', '薪资范围', '备注']

function generateTemplate() {
  return EMPLOYMENT_HEADERS.join(',') + '\n' + '张三,2024001,男,生物工程,XX生物科技有限公司,研发助理,2024-07-01,民营企业,6000-8000,已签三方'
}

export default function EmploymentData() {
  const [records, setRecords] = useState([])
  const [search, setSearch] = useState('')
  const fileRef = useRef(null)

  const key = 'counselor_employment_data'
  useEffect(() => { try { setRecords(JSON.parse(localStorage.getItem(key) || '[]')) } catch { setRecords([]) } }, [])
  const save = (data) => { localStorage.setItem(key, JSON.stringify(data)); setRecords(data) }

  const filtered = records.filter(r =>
    Object.values(r).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  )

  const stats = {
    total: records.length,
    employed: records.filter(r => r['就业单位'] && r['就业单位'].trim()).length,
    rate: records.length ? Math.round(records.filter(r => r['就业单位'] && r['就业单位'].trim()).length / records.length * 100) : 0,
  }

  const handleDownloadTemplate = () => {
    const blob = new Blob(['﻿' + generateTemplate()], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = '就业数据模板.csv'; a.click()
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
        const row = { id: 'em_' + Date.now() + '_' + i, updatedAt: Date.now() }
        headers.forEach((h, idx) => { row[h] = (values[idx] || '').trim() })
        return row
      })
      save([...records, ...data])
      alert(`成功导入 ${data.length} 条就业数据`)
    }
    reader.readAsText(file, 'UTF-8')
    e.target.value = ''
  }

  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(records.filter(r => r.id !== id)) }
  const handleClearAll = () => { if (!window.confirm('确定清空所有就业数据？此操作不可恢复！')) return; save([]) }

  return (
    <div className={styles.page}>
      <div className={styles.headerLine}>
        <h1>💼 毕业班就业数据统计</h1>
        <PrivacyBadge />
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCard}><div className={styles.statNum}>{stats.total}</div><div className={styles.statLabel}>学生总数</div></div>
        <div className={styles.statCard}><div className={styles.statNum} style={{ color: 'var(--color-success)' }}>{stats.employed}</div><div className={styles.statLabel}>已就业人数</div></div>
        <div className={styles.statCard}><div className={styles.statNum}>{stats.rate}%</div><div className={styles.statLabel}>就业率</div></div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          <input className={styles.search} placeholder="搜索姓名/单位/学号..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 240 }} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={styles.btnOutline} onClick={handleDownloadTemplate}>📥 下载模板</button>
          <button className={styles.btnOutline} onClick={() => fileRef.current?.click()}>📤 上传数据</button>
          <input ref={fileRef} type="file" accept=".csv" onChange={handleUpload} style={{ display: 'none' }} />
          {records.length > 0 && <button className={styles.btnSmDanger} onClick={handleClearAll}>清空数据</button>}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.uploadZone} onClick={handleDownloadTemplate}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>📊</div>
          <p style={{ fontWeight: 500 }}>还没有就业数据</p>
          <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 4 }}>点击下载模板 → 填写数据 → 上传 CSV 文件</p>
        </div>
      ) : (
        <div className={styles.table} style={{ overflowX: 'auto' }}>
          <div className={styles.tableHeader} style={{ minWidth: 900 }}>
            {EMPLOYMENT_HEADERS.map(h => <span key={h} style={{ flex: 1, minWidth: 70 }}>{h}</span>)}
            <span style={{ width: 80 }}>操作</span>
          </div>
          {filtered.map(r => (
            <div key={r.id} className={styles.tableRow} style={{ minWidth: 900 }}>
              {EMPLOYMENT_HEADERS.map(h => <span key={h} style={{ flex: 1, minWidth: 70, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r[h] || '-'}</span>)}
              <span style={{ width: 80 }}><button className={styles.btnSmDanger} onClick={() => handleDelete(r.id)}>删除</button></span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
