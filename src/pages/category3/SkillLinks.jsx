import styles from './Category3.module.css'

const SKILLS = [
  { icon: '🔐', title: '文件加密 Skill', desc: '对导出文件自动 AES-256 加密，保护学生隐私数据', status: '推荐安装' },
  { icon: '💾', title: '数据备份 Skill', desc: '定时将本地数据导出加密备份到指定文件夹', status: '推荐安装' },
  { icon: '🔍', title: '脱敏检查 Skill', desc: '对外发布内容自动扫描并警告敏感信息（姓名/学号/手机号）', status: '推荐安装' },
  { icon: '🛡️', title: '权限控制 Skill', desc: '敏感页面（心理台账等）需额外确认才能进入', status: '推荐安装' },
  { icon: '📊', title: '数据可视化 Skill', desc: '就业数据 / 学生分布一键生成图表和报表', status: '可选' },
  { icon: '📧', title: '通知推送 Skill', desc: '重要提醒通过企业微信/邮件自动发送', status: '可选' },
]

const IMA_LINK = 'https://ima.qq.com'

export default function SkillLinks() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>🔗 Skill 链接 & 外部入口</h1>

      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 14, marginTop: 8 }}>🤖 IMA 知识库</h2>
      <a href={IMA_LINK} target="_blank" rel="noopener noreferrer" className={styles.skillCard} style={{ marginBottom: 24, borderColor: 'var(--color-primary-light)', background: 'var(--color-bg)' }}>
        <div className={styles.skillIcon}>📚</div>
        <h3>IMA 知识库 ↗</h3>
        <p>点击跳转至 ima.qq.com — 腾讯 AI 知识库平台</p>
      </a>

      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>🛠️ 推荐安全 Skills</h2>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
        以下 Skills 可增强工作台的数据安全和工作效率。考虑到辅导员文件和数据的安全性，强烈建议安装前四项。
      </p>
      <div className={styles.skillGrid}>
        {SKILLS.map(skill => (
          <div key={skill.title} className={styles.skillCard} style={{ cursor: 'default' }}>
            <div className={styles.skillIcon}>{skill.icon}</div>
            <h3>{skill.title}</h3>
            <p>{skill.desc}</p>
            <span style={{
              display: 'inline-block', marginTop: 8, fontSize: 11, padding: '2px 8px', borderRadius: 10,
              background: skill.status === '推荐安装' ? 'var(--color-danger-bg)' : 'var(--color-bg)',
              color: skill.status === '推荐安装' ? 'var(--color-danger)' : 'var(--color-text-muted)',
            }}>{skill.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
