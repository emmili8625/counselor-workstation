import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Dashboard.module.css'

const QUICK_LINKS = [
  { icon: '📋', label: '谈心谈话', path: '/category2/talk-records', color: '#C0392B' },
  { icon: '📊', label: '就业数据', path: '/category2/employment', color: '#6B8E4E' },
  { icon: '🔍', label: '学生查询', path: '/category2/student-analysis', color: '#5B7F95' },
  { icon: '📍', label: '定位查寝', path: '/category2/dorm-check', color: '#D4A017' },
  { icon: '📝', label: '写日报', path: '/category1/work-report', color: '#8B6914' },
  { icon: '📰', label: '今日热点', path: '/category3/news', color: '#C4A35A' },
  { icon: '📚', label: '每日练习', path: '/category3/quiz', color: '#5B7F95' },
  { icon: '🤖', label: 'IMA知识库', path: '/category3/news', external: 'https://ima.qq.com', color: '#8B6914' },
]

const STUDENT_STATS = [
  { label: '所带学生总数', value: '200', unit: '人', trend: null },
  { label: '本周谈心谈话', value: '3', unit: '次', trend: '+1' },
  { label: '待办事项', value: '5', unit: '项', trend: '⚠' },
  { label: '重点关注学生', value: '--', unit: '', trend: '🔒' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 9) setGreeting('早上好')
    else if (hour < 12) setGreeting('上午好')
    else if (hour < 14) setGreeting('中午好')
    else if (hour < 18) setGreeting('下午好')
    else setGreeting('晚上好')
  }, [])

  return (
    <div className={styles.dashboard}>
      <div className={styles.welcome}>
        <h1>{greeting}，黄老师 👋</h1>
        <p>今天是 {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
      </div>

      {/* 统计卡片 */}
      <div className={styles.statsRow}>
        {STUDENT_STATS.map(stat => (
          <div key={stat.label} className={styles.statCard}>
            <div className={styles.statValue}>
              {stat.value}<span className={styles.statUnit}>{stat.unit}</span>
            </div>
            <div className={styles.statLabel}>{stat.label}</div>
            {stat.trend && <div className={styles.statTrend}>{stat.trend}</div>}
          </div>
        ))}
      </div>

      {/* 快捷入口 */}
      <h2 className={styles.sectionTitle}>快捷入口</h2>
      <div className={styles.quickGrid}>
        {QUICK_LINKS.map(link => (
          <div
            key={link.label}
            className={styles.quickCard}
            onClick={() => link.external ? window.open(link.external, '_blank') : navigate(link.path)}
          >
            <div className={styles.quickIcon} style={{ background: link.color + '15', color: link.color }}>
              {link.icon}
            </div>
            <span className={styles.quickLabel}>{link.label}</span>
          </div>
        ))}
      </div>

      {/* 最近文档 + 提醒 */}
      <div className={styles.bottomRow}>
        <div className={styles.recentDocs}>
          <h2 className={styles.sectionTitle}>📄 最近文档</h2>
          <div className={styles.emptyState}>
            <p>还没有文档记录</p>
            <p className={styles.hint}>开始使用左侧导航栏归档资料吧</p>
          </div>
        </div>
        <div className={styles.reminders}>
          <h2 className={styles.sectionTitle}>⏰ 今日提醒</h2>
          <div className={styles.reminderList}>
            <div className={styles.reminderItem}>📰 已推送今日社会热点</div>
            <div className={styles.reminderItem}>📚 已推送思政政策学习</div>
            <div className={styles.reminderItem}>📝 今日练习题库已更新</div>
            <div className={styles.reminderItem}>⚠️ 自动化提醒功能待配置</div>
          </div>
        </div>
      </div>
    </div>
  )
}
