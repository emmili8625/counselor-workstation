import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import NavGroup from './NavGroup'
import styles from './Sidebar.module.css'

const NAV_DATA = [
  {
    id: 'cat1',
    title: '辅导员工作相关资料与文件',
    items: [
      { id: '01', label: '01 思想理论教育和价值引领', path: '/category1/01', children: [
        { id: '01-1', label: '主题班会方案与记录', path: '/category1/01/sub1' },
        { id: '01-2', label: '思政教育材料', path: '/category1/01/sub2' },
        { id: '01-3', label: '学生思想动态调研', path: '/category1/01/sub3' },
        { id: '01-4', label: '价值引领活动记录', path: '/category1/01/sub4' },
      ]},
      { id: '02', label: '02 党团和班级建设', path: '/category1/02', children: [
        { id: '02-1', label: '班委选举与培养记录', path: '/category1/02/sub1' },
        { id: '02-2', label: '团支部活动方案与记录', path: '/category1/02/sub2' },
        { id: '02-3', label: '班级制度建设', path: '/category1/02/sub3' },
      ]},
      { id: '03', label: '03 学风建设', path: '/category1/03', children: [
        { id: '03-1', label: '学风建设方案', path: '/category1/03/sub1' },
        { id: '03-2', label: '考勤汇总', path: '/category1/03/sub2' },
        { id: '03-3', label: '学业预警记录', path: '/category1/03/sub3' },
        { id: '03-4', label: '学习经验交流会记录', path: '/category1/03/sub4' },
        { id: '03-5', label: '学风督导材料', path: '/category1/03/sub5' },
      ]},
      { id: '04', label: '04 学生日常事务管理', path: '/category1/04', children: [
        { id: '04-1', label: '请假审批存根', path: '/category1/04/sub1' },
        { id: '04-2', label: '奖助学金评定材料', path: '/category1/04/sub2' },
        { id: '04-3', label: '评优评先记录', path: '/category1/04/sub3' },
        { id: '04-4', label: '宿舍管理记录', path: '/category1/04/sub4' },
        { id: '04-5', label: '通知公告与家长信', path: '/category1/04/sub5' },
      ]},
      { id: '05', label: '05 心理健康教育与咨询 🔒', path: '/category1/05', children: [
        { id: '05-1', label: '心理排查记录', path: '/category1/05/sub1' },
        { id: '05-2', label: '谈心谈话记录', path: '/category1/05/sub2' },
        { id: '05-3', label: '心理危机干预记录', path: '/category1/05/sub3' },
        { id: '05-4', label: '心理健康活动记录', path: '/category1/05/sub4' },
      ]},
      { id: '06', label: '06 网络思想政治教育 🔒', path: '/category1/06', children: [
        { id: '06-1', label: '网络思政平台运营记录', path: '/category1/06/sub1' },
        { id: '06-2', label: '线上主题教育记录', path: '/category1/06/sub2' },
        { id: '06-3', label: '网络舆情引导材料', path: '/category1/06/sub3' },
      ]},
      { id: '07', label: '07 校园危机事件应对 🔒', path: '/category1/07', children: [
        { id: '07-1', label: '突发事件处理记录', path: '/category1/07/sub1' },
        { id: '07-2', label: '应急预案', path: '/category1/07/sub2' },
        { id: '07-3', label: '事件报告及跟进材料', path: '/category1/07/sub3' },
      ]},
      { id: '08', label: '08 职业规划与就业创业指导', path: '/category1/08', children: [
        { id: '08-1', label: '就业指导记录', path: '/category1/08/sub1' },
        { id: '08-2', label: '生涯规划辅导记录', path: '/category1/08/sub2' },
        { id: '08-3', label: '就业数据追踪', path: '/category1/08/sub3' },
        { id: '08-4', label: '创业指导材料', path: '/category1/08/sub4' },
      ]},
      { id: '09', label: '09 理论和实践研究', path: '/category1/09', children: [
        { id: '09-1', label: '发表论文', path: '/category1/09/sub1' },
        { id: '09-2', label: '课题立项与结题', path: '/category1/09/sub2' },
        { id: '09-3', label: '调研报告', path: '/category1/09/sub3' },
        { id: '09-4', label: '工作研究文章', path: '/category1/09/sub4' },
      ]},
      { id: 'wr', label: '📊 工作汇报', path: '/category1/work-report' },
      { id: 'mm', label: '📋 会议纪要', path: '/category1/meeting-minutes' },
      { id: 'cg', label: '🏆 竞赛指导', path: '/category1/competition' },
      { id: 'cp', label: '02 素质能力与学习晋升', path: '/category1/competency' },
      { id: 'sd', label: '03 数据分析', path: '/category1/student-data' },
      { id: 'rb', label: '04 小红书运营', path: '/category1/redbook' },
      { id: 'cc', label: '05 内容创作', path: '/category1/content' },
      { id: 'ta', label: '06 教学辅助', path: '/category1/teaching' },
      { id: 'tl', label: '07 模板库', path: '/category1/templates' },
    ]
  },
  {
    id: 'cat2',
    title: '辅导员日常带班学生数据统计分析 🔒',
    items: [
      { id: 'tr', label: '1. 谈心谈话记录统计', path: '/category2/talk-records' },
      { id: 'em', label: '2. 毕业班就业数据统计', path: '/category2/employment' },
      { id: 'sa', label: '3. 班级学生数据分析', path: '/category2/student-analysis' },
      { id: 'dc', label: '4. 定位查寝小程序', path: '/category2/dorm-check' },
    ]
  },
  {
    id: 'cat3',
    title: '快捷工具',
    items: [
      { id: 'ar', label: '1. 自动化提醒', path: '/category3/reminders' },
      { id: 'sk', label: '2. Skill 链接', path: '/category3/skills' },
      { id: 'nw', label: '3. IMA 知识库入口', path: '/category3/news', external: 'https://ima.qq.com' },
      { id: 'dn', label: '4. 每日社会热点新闻', path: '/category3/news' },
      { id: 'dp', label: '5. 每日思政政策学习', path: '/category3/policy' },
      { id: 'qz', label: '6. 每日练习题库', path: '/category3/quiz' },
    ]
  }
]

export default function Sidebar({ collapsed, onToggle }) {
  const [expanded, setExpanded] = useState({})

  const toggleGroup = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.brand}>
        {!collapsed && <span className={styles.brandText}>🌰 开心果助手</span>}
        <button className={styles.toggle} onClick={onToggle}>
          {collapsed ? '☰' : '✕'}
        </button>
      </div>
      <nav className={styles.nav}>
        {NAV_DATA.map(cat => (
          <NavGroup
            key={cat.id}
            category={cat}
            expanded={expanded}
            onToggle={toggleGroup}
            collapsed={collapsed}
          />
        ))}
      </nav>
    </aside>
  )
}
