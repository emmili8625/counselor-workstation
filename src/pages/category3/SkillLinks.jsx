import styles from './Category3.module.css'

const SKILLS = [
  { icon: '🔐', title: '文件加密 Skill', desc: '对导出文件自动 AES-256 加密，保护学生隐私数据', status: '推荐安装' },
  { icon: '💾', title: '数据备份 Skill', desc: '定时将本地数据导出加密备份到指定文件夹', status: '推荐安装' },
  { icon: '🔍', title: '脱敏检查 Skill', desc: '对外发布内容自动扫描并警告敏感信息（姓名/学号/手机号）', status: '推荐安装' },
  { icon: '🛡️', title: '权限控制 Skill', desc: '敏感页面需额外确认才能进入', status: '推荐安装' },
  { icon: '📊', title: 'excel-sync 数据同步', desc: 'Excel/CSV 与飞书表格双向同步，支持预览与校验', status: '已安装' },
  { icon: '📝', title: '飞书文档 Skill', desc: '创建、读取、更新飞书文档，支持 Markdown/HTML 转换', status: '已安装' },
  { icon: '🎨', title: '设计系统模板 Skill', desc: '54 个品牌级 UI 风格，一键复用', status: '可选' },
  { icon: '📚', title: '学习助手 Skill', desc: '生成学习计划、测验、抽认卡、复习材料并跟踪进度', status: '可选' },
]

const IMA_FEATURES = [
  { icon: '🔍', title: '搜索知识库', desc: '在对话中输入"帮我读取 IMA 知识库中关于 XXX 的内容"' },
  { icon: '📖', title: '读取笔记', desc: '在对话中输入"帮我读取 IMA 笔记中的 XXX"' },
  { icon: '✍️', title: '写入笔记', desc: '把以下内容保存到 IMA 笔记: XXX' },
  { icon: '📋', title: '知识库列表', desc: '在对话中输入"帮我列出 IMA 知识库列表"' },
]

export default function SkillLinks() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>🔗 Skill 链接 & 外部入口</h1>

      {/* IMA 知识库入口 — 参考截图29 */}
      <div style={{ background: 'var(--color-bg)', border: '2px solid var(--color-primary-light)', borderRadius: 'var(--radius-lg)', padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <span style={{ fontSize: 36 }}>🤖</span>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>IMA 知识库入口</h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 2 }}>个人知识管理与检索 · 已连接</p>
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
          IMA 是腾讯推出的个人知识管理工具，支持笔记、知识库、文档管理和智能检索。可直接在对话中调用 IMA 接口检索你的个人知识库。
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <a href="https://ima.qq.com" target="_blank" rel="noopener noreferrer"
            style={{ padding: '10px 20px', background: 'var(--color-primary)', color: '#fff', borderRadius: 'var(--radius-sm)', fontSize: 14, fontWeight: 500, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            🚀 直接进入 IMA
          </a>
          <a href="https://ima.qq.com" target="_blank" rel="noopener noreferrer"
            style={{ padding: '10px 20px', border: '1px solid var(--color-primary)', color: 'var(--color-primary)', borderRadius: 'var(--radius-sm)', fontSize: 14, textDecoration: 'none' }}>
            🌐 IMA 网页版
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {IMA_FEATURES.map(f => (
            <div key={f.title} style={{ background: 'var(--color-bg-card)', padding: 12, borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{f.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{f.title}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4 }}>{f.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: 10, background: 'var(--color-success-bg)', borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--color-success)', textAlign: 'center' }}>
          ✅ IMA 连接器已启用！你现在可以在对话中直接说「搜索 IMA 知识库中关于XXX的内容」，系统将自动调用 IMA 接口检索你的个人知识库。
        </div>
      </div>

      {/* Skill 列表 — 参考截图22 */}
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>🛠️ WorkBuddy Skill 列表</h2>
      <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
        已安装 {SKILLS.length} 个技能。点击任意技能卡片查看详情与使用说明。
      </p>
      <div className={styles.skillGrid}>
        {SKILLS.map(skill => (
          <div key={skill.title} className={styles.skillCard} style={{ cursor: 'default' }}>
            <div className={styles.skillIcon}>{skill.icon}</div>
            <h3>{skill.title}</h3>
            <p>{skill.desc}</p>
            <span style={{
              display: 'inline-block', marginTop: 8, fontSize: 11, padding: '2px 8px', borderRadius: 10,
              background: skill.status === '推荐安装' ? 'var(--color-danger-bg)' : skill.status === '已安装' ? 'var(--color-success-bg)' : 'var(--color-bg)',
              color: skill.status === '推荐安装' ? 'var(--color-danger)' : skill.status === '已安装' ? 'var(--color-success)' : 'var(--color-text-muted)',
            }}>{skill.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
