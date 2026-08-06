import styles from './Category3.module.css'

const POLICY_ITEMS = [
  { id: 1, title: '习近平：培养德智体美劳全面发展的社会主义建设者和接班人', source: '学习强国', date: '2026-08-05', summary: '习近平总书记强调，要坚持把立德树人作为教育的根本任务，把思想政治工作贯穿教育教学全过程，实现全程育人、全方位育人，努力培养担当民族复兴大任的时代新人。' },
  { id: 2, title: '《习近平关于教育的重要论述》摘编：高校立身之本在于立德树人', source: '学习强国', date: '2026-08-05', summary: '高校只有抓住培养社会主义建设者和接班人这个根本才能办好，才能办出中国特色世界一流大学。要把立德树人内化到大学建设和管理各领域、各方面、各环节。' },
  { id: 3, title: '新时代高校教师职业行为十项准则（重温）', source: '教育部', date: '2026-08-04', summary: '坚定政治方向、自觉爱国守法、传播优秀文化、潜心教书育人、关心爱护学生、坚持言行雅正、遵守学术规范、秉持公平诚信、坚守廉洁自律、积极奉献社会。' },
  { id: 4, title: '《普通高等学校辅导员队伍建设规定》要点解读', source: '教育部令第43号', date: '2026-08-04', summary: '辅导员是开展大学生思想政治教育的骨干力量，是高等学校学生日常思想政治教育和管理工作的组织者、实施者、指导者。辅导员应当努力成为学生成长成才的人生导师和健康生活的知心朋友。' },
  { id: 5, title: '二十届三中全会教育相关精神：深化教育综合改革', source: '新华社', date: '2026-08-03', summary: '加快建设高质量教育体系，统筹推进育人方式、办学模式、管理体制、保障机制改革。完善立德树人机制，推进大中小学思政课一体化改革创新。' },
  { id: 6, title: '高校意识形态工作责任制实施细则（学习要点）', source: '中宣部/教育部', date: '2026-08-03', summary: '落实党委（党组）意识形态工作主体责任，把意识形态工作作为党的建设重要内容，纳入重要议事日程，纳入领导班子、领导干部目标管理。' },
]

export default function DailyPolicy() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📚 每日思政政策学习</h1>
      <div className={styles.toolbar}>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          内容来源：学习强国 | 每天早上 8:00 推送更新
        </p>
        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
          {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })} 更新
        </span>
      </div>

      {POLICY_ITEMS.map(item => (
        <div key={item.id} className={styles.contentCard}>
          <h3>{item.title}</h3>
          <div className={styles.contentMeta}>
            <span>📅 {item.date}</span>
            <span>📎 {item.source}</span>
          </div>
          <p>{item.summary}</p>
        </div>
      ))}

      <div className={styles.note}>
        💡 政策学习内容每周更新。建议每日阅读后在学习笔记中记录心得（可归档至"09 理论和实践研究"）。
      </div>
    </div>
  )
}
