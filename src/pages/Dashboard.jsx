import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { DASHBOARD_STATS, COLLEGE, CAMPUS, GRADE } from '../data/students'
import styles from './Dashboard.module.css'

const MAJOR_COLORS = ['#8B6914', '#C4A35A', '#6B8E4E', '#5B7F95', '#D4A017', '#B5736A']

const WORK_SECTIONS = [
  { key: '01', path: '/category1/01', icon: '📋', label: '辅导员常规工作材料归档', desc: '九大职责文档归档' },
  { key: '02', path: '/category1/competency', icon: '📈', label: '素质能力与学习晋升', desc: '大赛/职称/课题/培训' },
  { key: '03', path: '/category1/student-data', icon: '📊', label: '数据分析', desc: '台账/问卷/工作台账' },
  { key: '04', path: '/category1/redbook', icon: '📱', label: '小红书运营', desc: '选题/素材/数据复盘' },
  { key: '05', path: '/category1/content', icon: '✍️', label: '内容创作', desc: '公众号/排版/跨平台' },
  { key: '06', path: '/category1/teaching', icon: '🎓', label: '教学辅助', desc: '教案/案例/共享资源' },
  { key: '07', path: '/category1/templates', icon: '📁', label: '模板库', desc: '文档模板/脚本工具' },
]

const COMPETITION_CATEGORIES = [
  { name: '创新创业类', items: '互联网+ | 挑战杯 | 三创赛 | 学创杯 | 创青春 | iCAN' },
  { name: '职业规划与就业类', items: '职业规划大赛 | 正大杯' },
  { name: '社会实践与志愿服务类', items: '三下乡返家乡 | 西部计划 | 志愿服务项目大赛' },
  { name: '文化艺术类', items: '中华经典诵写讲 | 大学生艺术展演 | 心理情景剧 | 外研社国才杯' },
  { name: '学术科技类', items: '数学建模 | 市调大赛 | 广告艺术 | 节能减排' },
  { name: '思政与理论类', items: '讲思政课 | 微电影 | 网络文化节' },
]

const QUICK_LINKS = [
  { icon: '💬', label: '谈心谈话', path: '/category2/talk-records', color: '#C0392B' },
  { icon: '💼', label: '就业数据', path: '/category2/employment', color: '#6B8E4E' },
  { icon: '👥', label: '学生查询', path: '/category2/student-analysis', color: '#5B7F95' },
  { icon: '📝', label: '写周报', path: '/category1/work-report', color: '#8B6914' },
  { icon: '📰', label: '今日热点', path: '/category3/news', color: '#C4A35A' },
  { icon: '📚', label: '每日练习', path: '/category3/quiz', color: '#5B7F95' },
  { icon: '🤖', label: 'IMA知识库', path: '/category3/news', external: 'https://ima.qq.com', color: '#8B6914' },
  { icon: '⏰', label: '自动化提醒', path: '/category3/reminders', color: '#D4A017' },
]

function countDocs(prefix) {
  try {
    let total = 0
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith(prefix)) {
        try { total += JSON.parse(localStorage.getItem(k) || '[]').length } catch {}
      }
    }
    return total
  } catch { return 0 }
}

function countSubdirs(prefix) {
  try {
    const seen = new Set()
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith(prefix)) seen.add(k)
    }
    return seen.size
  } catch { return 0 }
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [greeting, setGreeting] = useState('')
  const [talkCount, setTalkCount] = useState(0)
  const [recentDocs, setRecentDocs] = useState([])

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 9) setGreeting('早上好')
    else if (hour < 12) setGreeting('上午好')
    else if (hour < 14) setGreeting('中午好')
    else if (hour < 18) setGreeting('下午好')
    else setGreeting('晚上好')

    try {
      const records = JSON.parse(localStorage.getItem('counselor_talk_records') || '[]')
      setTalkCount(records.length)
    } catch {}

    // Gather recent documents from localStorage
    try {
      const allDocs = []
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i)
        if (k && k.startsWith('counselor_')) {
          try {
            const items = JSON.parse(localStorage.getItem(k) || '[]')
            if (Array.isArray(items)) {
              items.forEach(item => {
                if (item.updatedAt) allDocs.push({ key: k, ...item })
              })
            }
          } catch {}
        }
      }
      allDocs.sort((a, b) => b.updatedAt - a.updatedAt)
      setRecentDocs(allDocs.slice(0, 5))
    } catch {}
  }, [])

  const s = DASHBOARD_STATS
  const majorEntries = Object.entries(s.majors).sort((a, b) => b[1] - a[1])

  // Per-section doc counts
  const sectionStats = WORK_SECTIONS.map(sec => {
    const docPrefix = sec.key === '01' ? 'counselor_docs_0' : `counselor_`
    let count = 0, dirs = 0
    if (sec.key === '01') {
      count = countDocs('counselor_docs_0')
      dirs = countSubdirs('counselor_docs_0')
    } else if (sec.key === '02') {
      count = countDocs('counselor_comp_')
      dirs = countSubdirs('counselor_comp_')
    } else if (sec.key === '03') {
      count = countDocs('counselor_sd_')
      dirs = countSubdirs('counselor_sd_')
    } else if (sec.key === '04') {
      count = countDocs('counselor_rb_')
      dirs = countSubdirs('counselor_rb_')
    } else if (sec.key === '05') {
      count = countDocs('counselor_cc_')
      dirs = countSubdirs('counselor_cc_')
    } else if (sec.key === '06') {
      count = countDocs('counselor_ta_')
      dirs = countSubdirs('counselor_ta_')
    } else if (sec.key === '07') {
      count = countDocs('counselor_tl_')
      dirs = countSubdirs('counselor_tl_')
    }
    return { ...sec, count, dirs }
  })

  return (
    <div className={styles.dashboard}>
      <div className={styles.welcome}>
        <h1>{greeting}，黄老师 👋</h1>
        <p>
          {COLLEGE} · {GRADE} · {CAMPUS} 校区 · 带班 {s.total} 人
          <span style={{ marginLeft: 12, fontSize: 12, color: 'var(--color-text-muted)' }}>
            高职院校专职辅导员 | 教学: 创新创业 / 职业生涯规划 / 就业指导
          </span>
        </p>
      </div>

      {/* 核心统计卡片 */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{s.total}<span className={styles.statUnit}>人</span></div>
          <div className={styles.statLabel}>学生总数</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{s.gender['男']}<span className={styles.statUnit}>男</span> <span style={{fontSize:16}}>/</span> {s.gender['女']}<span className={styles.statUnit}>女</span></div>
          <div className={styles.statLabel}>性别分布</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{talkCount}<span className={styles.statUnit}>条</span></div>
          <div className={styles.statLabel}>谈心谈话记录</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{s.political['中共党员'] + s.political['中共预备党员']}<span className={styles.statUnit}>人</span></div>
          <div className={styles.statLabel}>党员（含预备）</div>
        </div>
      </div>

      {/* 工作板块 — 参考截图4 */}
      <h2 className={styles.sectionTitle}>工作板块</h2>
      <div className={styles.workGrid}>
        {sectionStats.map(sec => (
          <div key={sec.key} className={styles.workCard} onClick={() => navigate(sec.path)}>
            <div className={styles.workIcon}>{sec.icon}</div>
            <div className={styles.workInfo}>
              <div className={styles.workLabel}>{sec.label}</div>
              <div className={styles.workDesc}>{sec.desc}</div>
              <div className={styles.workMeta}>{sec.dirs} 个子目录{sec.count > 0 ? ` · ${sec.count} 个文件` : ''}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 快捷入口 */}
      <h2 className={styles.sectionTitle}>快捷入口</h2>
      <div className={styles.quickGrid}>
        {QUICK_LINKS.map(link => (
          <div key={link.label} className={styles.quickCard}
            onClick={() => link.external ? window.open(link.external, '_blank') : navigate(link.path)}>
            <div className={styles.quickIcon} style={{ background: link.color + '15', color: link.color }}>{link.icon}</div>
            <span className={styles.quickLabel}>{link.label}</span>
          </div>
        ))}
      </div>

      {/* 底部两栏：专业分布 + 竞赛指导 */}
      <div className={styles.bottomRow}>
        <div className={styles.panel}>
          <h2 className={styles.sectionTitle}>📊 专业分布</h2>
          <div className={styles.majorBar}>
            {majorEntries.map(([name, count], i) => (
              <div key={name} className={styles.majorItem}>
                <div className={styles.majorLabel}><span>{name}</span><span>{count}人</span></div>
                <div className={styles.majorTrack}>
                  <div className={styles.majorFill} style={{ width: `${(count / s.total * 100).toFixed(0)}%`, background: MAJOR_COLORS[i] }} />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.miniStats} style={{ marginTop: 16 }}>
            <div className={styles.miniItem}><span className={styles.miniVal}>{s.batch['普通批']}</span><span className={styles.miniLbl}>普通批</span></div>
            <div className={styles.miniItem}><span className={styles.miniVal}>{s.batch['退役士兵批']}</span><span className={styles.miniLbl}>退役士兵</span></div>
            <div className={styles.miniItem}><span className={styles.miniVal}>{s.graduate['应届毕业生']}</span><span className={styles.miniLbl}>应届</span></div>
            <div className={styles.miniItem}><span className={styles.miniVal}>{s.graduate['往届毕业生']}</span><span className={styles.miniLbl}>往届</span></div>
            <div className={styles.miniItem}><span className={styles.miniVal}>{s.political['共青团员']}</span><span className={styles.miniLbl}>共青团员</span></div>
            <div className={styles.miniItem}><span className={styles.miniVal}>6</span><span className={styles.miniLbl}>专业方向</span></div>
          </div>
        </div>

        <div className={styles.panel}>
          <h2 className={styles.sectionTitle}>🏆 竞赛指导 · 涵盖赛事（6大类23项）</h2>
          {COMPETITION_CATEGORIES.map(cat => (
            <div key={cat.name} className={styles.compRow}>
              <div className={styles.compName}>{cat.name}</div>
              <div className={styles.compItems}>{cat.items}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 最近文档 */}
      {recentDocs.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>📄 最近文档</h2>
          <div className={styles.recentList}>
            {recentDocs.map((doc, i) => (
              <div key={i} className={styles.recentItem}>
                <span className={styles.recentName}>{doc.title || doc.studentName || '未命名'}</span>
                <span className={styles.recentDate}>{new Date(doc.updatedAt).toLocaleDateString('zh-CN')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
