import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import styles from './Shell.module.css'

export default function Shell({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()

  return (
    <div className={styles.shell}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main className={styles.main}>
        <header className={styles.header}>
          <button className={styles.homeBtn} onClick={() => navigate('/')}>
            🏠 首页
          </button>
          <div className={styles.headerRight}>
            <span className={styles.greeting}>黄老师，下午好 ☀️</span>
            <span className={styles.badge}>开心果助手 v1.0</span>
          </div>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  )
}
