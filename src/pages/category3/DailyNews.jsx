import styles from './Category3.module.css'

const TODAY_NEWS = [
  { id: 1, title: '教育部部署2026年高校思想政治工作重点任务', source: '教育部官网', time: '2026-08-05', tag: '思政政策', summary: '教育部印发通知，要求各高校深入学习习近平新时代中国特色社会主义思想，将立德树人成效作为检验学校一切工作的根本标准，全面推进"时代新人铸魂工程"。' },
  { id: 2, title: '高校毕业生就业"百日冲刺"行动持续推进', source: '中国教育报', time: '2026-08-04', tag: '就业指导', summary: '教育部联合人社部开展的2026届高校毕业生就业"百日冲刺"行动进入关键阶段。截至目前，全国高校毕业生就业去向落实率较去年同期提升2.3个百分点，各地各高校累计举办线上线下招聘活动超过3.5万场。' },
  { id: 3, title: '大学生心理健康教育新指南发布：强调预防为主、关口前移', source: '中国青年报', time: '2026-08-04', tag: '心理健康', summary: '教育部联合国家卫健委发布新版《大学生心理健康教育工作指南》，明确提出要构建"学校-院系-班级-宿舍"四级心理危机预警网络，每学期至少开展一次全覆盖心理排查。' },
  { id: 4, title: '2026年全国高校辅导员素质能力大赛报名启动', source: '思政司通知', time: '2026-08-03', tag: '素能提升', summary: '2026年全国高校辅导员素质能力大赛已启动报名，赛事分为基础知识测试、案例研讨、谈心谈话三个环节，省级选拔赛拟于9月下旬举行。' },
  { id: 5, title: '高校网络思政工作创新案例：用新媒体讲好中国故事', source: '光明日报', time: '2026-08-03', tag: '网络思政', summary: '报道了全国多所高校在短视频平台开展网络思政教育的创新实践，包括"辅导员说"系列微课、思政主题直播等形式的探索与成效。' },
  { id: 6, title: '暑期社会实践热潮：全国超百万大学生奔赴基层一线', source: '人民日报', time: '2026-08-02', tag: '社会实践', summary: '2026年全国大中专学生志愿者暑期"三下乡"社会实践活动全面展开，预计参与学生人数将突破120万，覆盖全国2800多个县区。' },
  { id: 7, title: '人社部：2026年应届高校毕业生规模预计达1198万人', source: '人社部发布会', time: '2026-08-02', tag: '就业形势', summary: '人社部新闻发言人表示，2026届全国普通高校毕业生规模预计达1198万人，同比增加21万人，就业总量压力依然较大，各部门将加大政策性岗位和市场化岗位供给。' },
  { id: 8, title: '高校辅导员队伍建设新规：职称评审单列计划、单设标准', source: '教育部', time: '2026-08-01', tag: '队伍建设', summary: '教育部等六部门联合印发《关于加强新时代高校辅导员队伍建设的实施意见》，明确辅导员职称评审实行单列计划、单设标准、单独评审，打通辅导员职业发展通道。' },
]

export default function DailyNews() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📰 每日社会热点新闻梳理</h1>
      <div className={styles.toolbar}>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          每天早上 8:00 推送更新，梳理与辅导员工作相关的时政热点
        </p>
        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
          {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })} 更新
        </span>
      </div>

      {TODAY_NEWS.map(news => (
        <div key={news.id} className={styles.contentCard}>
          <h3>{news.title}</h3>
          <div className={styles.contentMeta}>
            <span>📅 {news.time}</span>
            <span>📎 {news.source}</span>
            <span style={{ background: 'var(--color-primary-lighter)', color: 'var(--color-primary)', padding: '1px 8px', borderRadius: 10, fontSize: 11 }}>{news.tag}</span>
          </div>
          <p>{news.summary}</p>
        </div>
      ))}

      <div className={styles.note}>
        💡 新闻内容每周更新，也可手动编辑 <code>src/pages/category3/DailyNews.jsx</code> 中的 TODAY_NEWS 数组。
      </div>
    </div>
  )
}
