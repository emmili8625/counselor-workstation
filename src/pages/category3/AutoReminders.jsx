import { useState, useEffect } from 'react'
import Modal from '../../components/Modal'
import styles from './Category3.module.css'

const DEFAULT_REMINDERS = [
  { id: 'r1', title: '每日社会热点新闻推送', time: '08:00', repeat: 'weekday', enabled: true, category: 'news' },
  { id: 'r2', title: '每日思政政策学习推送', time: '08:00', repeat: 'weekday', enabled: true, category: 'policy' },
  { id: 'r3', title: '每日练习题库更新提醒', time: '09:00', repeat: 'daily', enabled: true, category: 'quiz' },
]

export default function AutoReminders() {
  const [reminders, setReminders] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', time: '09:00', repeat: 'daily', enabled: true })

  const key = 'counselor_reminders'
  useEffect(() => {
    const stored = localStorage.getItem(key)
    setReminders(stored ? JSON.parse(stored) : DEFAULT_REMINDERS)
  }, [])

  const save = (data) => { localStorage.setItem(key, JSON.stringify(data)); setReminders(data) }

  const toggle = (id) => save(reminders.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r))
  const handleDelete = (id) => { if (!window.confirm('确定删除？')) return; save(reminders.filter(r => r.id !== id)) }
  const handleAdd = () => {
    if (!form.title.trim()) return
    save([...reminders, { ...form, id: 'r_' + Date.now() }])
    setShowForm(false); setForm({ title: '', time: '09:00', repeat: 'daily', enabled: true })
  }

  // 简单的浏览器通知提醒（打开页面时检查）
  const [nextReminder, setNextReminder] = useState(null)
  useEffect(() => {
    const check = () => {
      const now = new Date()
      const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0')
      const active = reminders.filter(r => r.enabled && r.time === timeStr)
      if (active.length > 0) setNextReminder(active[0])
    }
    check()
    const interval = setInterval(check, 60000)
    return () => clearInterval(interval)
  }, [reminders])

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>⏰ 自动化提醒</h1>

      {nextReminder && (
        <div className={styles.alert}>🔔 提醒时间到：{nextReminder.title}</div>
      )}

      <div className={styles.toolbar}>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          设置自动化提醒任务，工作台打开时会根据时间自动推送通知
        </p>
        <button className={styles.btnPrimary} onClick={() => setShowForm(true)}>+ 新增提醒</button>
      </div>

      <div className={styles.list}>
        {reminders.map(r => (
          <div key={r.id} className={`${styles.reminderCard} ${!r.enabled ? styles.disabled : ''}`}>
            <div className={styles.reminderInfo}>
              <h3>{r.title}</h3>
              <div className={styles.meta}>
                <span>⏰ {r.time}</span>
                <span>🔄 {r.repeat === 'daily' ? '每天' : r.repeat === 'weekday' ? '工作日' : '每周'}</span>
              </div>
            </div>
            <div className={styles.actions}>
              <button className={r.enabled ? styles.btnSm : styles.btnSmPrimary} onClick={() => toggle(r.id)}>
                {r.enabled ? '禁用' : '启用'}
              </button>
              <button className={styles.btnSmDanger} onClick={() => handleDelete(r.id)}>删除</button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.note}>
        💡 <strong>提示：</strong>自动化提醒依赖浏览器打开工作台时触发。如需手机推送，可配合系统日历或企业微信机器人使用。
      </div>

      {showForm && (
        <Modal onClose={() => setShowForm(false)} title="新增提醒">
          <div className={styles.form}>
            <label>提醒标题 *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="例如：每周五提交周报" />
            <label>提醒时间</label><input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
            <label>重复方式</label>
            <select value={form.repeat} onChange={e => setForm({ ...form, repeat: e.target.value })} className={styles.select}>
              <option value="daily">每天</option><option value="weekday">工作日</option><option value="weekly">每周</option>
            </select>
            <div className={styles.formBtns}>
              <button className={styles.btnCancel} onClick={() => setShowForm(false)}>取消</button>
              <button className={styles.btnPrimary} onClick={handleAdd}>添加</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
