import { useState } from 'react'
import styles from './Category3.module.css'

const TODAY_QUIZ = {
  date: '2026-08-05',
  choice: [
    { id: 1, q: '辅导员工作的根本任务是？', options: ['A. 管理学生日常事务', 'B. 立德树人', 'C. 组织校园活动', 'D. 处理紧急事件'], answer: 'B. 立德树人' },
    { id: 2, q: '《普通高等学校辅导员队伍建设规定》中，辅导员与学生的配比原则上不低于？', options: ['A. 1:100', 'B. 1:200', 'C. 1:300', 'D. 1:500'], answer: 'B. 1:200' },
    { id: 3, q: '大学生心理健康教育的工作方针是？', options: ['A. 教育为主，治疗为辅', 'B. 预防为主，教育为辅', 'C. 预防为主、关口前移', 'D. 干预为主，教育为辅'], answer: 'C. 预防为主、关口前移' },
    { id: 4, q: '"三全育人"不包括以下哪项？', options: ['A. 全员育人', 'B. 全方位育人', 'C. 全过程育人', 'D. 全学科育人'], answer: 'D. 全学科育人' },
    { id: 5, q: '高校实践育人的主要内容不包括？', options: ['A. 社会实践', 'B. 创新创业', 'C. 军事训练', 'D. 期末考试'], answer: 'D. 期末考试' },
    { id: 6, q: '辅导员职业能力标准中，初级辅导员的工作年限要求是？', options: ['A. 1-3年', 'B. 2-4年', 'C. 3-5年', 'D. 4-6年'], answer: 'A. 1-3年' },
    { id: 7, q: '大学生思想政治教育的核心内容是？', options: ['A. 专业知识教育', 'B. 理想信念教育', 'C. 职业规划教育', 'D. 心理健康教育'], answer: 'B. 理想信念教育' },
    { id: 8, q: '学业预警制度中，一般将学生分为几个等级？', options: ['A. 2个', 'B. 3个', 'C. 4个', 'D. 5个'], answer: 'B. 3个（一般关注、重点关注、特别关注）' },
    { id: 9, q: '以下哪项不属于"十大"育人体系？', options: ['A. 课程育人', 'B. 科研育人', 'C. 考试育人', 'D. 文化育人'], answer: 'C. 考试育人' },
    { id: 10, q: '辅导员在危机事件处理中的首要原则是？', options: ['A. 及时上报', 'B. 保护学生安全', 'C. 控制事态', 'D. 保护现场'], answer: 'B. 保护学生安全' },
  ],
  fill: [
    { id: 1, q: '高校辅导员是开展大学生思想政治教育的____力量。', answer: '骨干' },
    { id: 2, q: '《普通高等学校学生管理规定》明确，学生对处分决定有异议的，可在接到处分决定书之日起____日内提出书面申诉。', answer: '10' },
    { id: 3, q: '大学生心理健康教育的"四级"预警网络包括：学校、院系、____、宿舍。', answer: '班级' },
    { id: 4, q: '辅导员工作职责包含____大方面。', answer: '九' },
    { id: 5, q: '国家奖学金每年奖励____万名特别优秀的全日制本专科学生。', answer: '6' },
    { id: 6, q: '家庭经济困难学生认定工作的基本原则是：坚持实事求是与____相结合。', answer: '客观公平' },
    { id: 7, q: '"挑战杯"全国大学生课外学术科技作品竞赛每____年举办一届。', answer: '两' },
    { id: 8, q: '大学生征兵入伍的年龄限制一般为____周岁以下。', answer: '22（本科）/ 24（研究生）' },
    { id: 9, q: '发展党员工作的总要求是：控制总量、优化结构、____、发挥作用。', answer: '提高质量' },
    { id: 10, q: '高校家庭经济困难学生认定档次一般分为：一般困难、____和特殊困难。', answer: '比较困难' },
  ],
  caseStudy: {
    title: '案例分析',
    content: '学生小张，大三，成绩中等。近期室友反映小张经常深夜不回宿舍，白天上课频繁缺勤，辅导员与其谈心时，小张表示自己在校外做直播兼职，月入过万，认为读书没有用，想退学全职做主播。作为辅导员，你将如何处理？',
    reference: '参考思路：\n1. 立即谈话，了解真实情况——校外住宿存在安全隐患，需第一时间了解其住宿地点和安全状况；\n2. 家校联动——联系家长了解情况，共同做好学生思想工作；\n3. 学业引导——帮助学生认识学历的重要性，分析退学的长期风险。短期经济利益不能替代长期发展；\n4. 制度告知——明确告知学校关于校外住宿、考勤管理的规章制度及违规后果；\n5. 生涯规划——帮助学生做好学业与兴趣的平衡规划，探讨在不影响学业前提下的折中方案；\n6. 持续关注——纳入重点关怀名单，定期跟进。',
  },
  talkScenario: {
    title: '谈心谈话',
    content: '学生小李（化名），大二，最近一个月情绪低落，上课注意力不集中，期中考试成绩明显下滑。室友反映小李经常一个人发呆、不参加集体活动。辅导员约谈小李时，小李说"觉得自己什么都做不好，对未来很迷茫"。请模拟一次谈心谈话。',
    reference: '参考思路：\n1. 建立信任——选择安静私密的环境，以关心而非评判的态度开始对话。先倾听，不急于给出建议；\n2. 共情回应——"听起来你最近压力很大，这种感觉一定很难受。谢谢你愿意跟我说这些。"；\n3. 探索原因——温和地了解情绪低落的具体原因（学业压力？人际关系？家庭因素？），不强迫；\n4. 资源链接——介绍学校心理咨询中心的免费服务，强调寻求帮助是勇敢的表现；\n5. 制定小目标——与学生一起制定近期可实现的小目标，重建自信；\n6. 评估风险——关注是否有自伤风险，必要时启动心理危机干预程序；\n7. 持续跟踪——安排一周后的跟进谈话，保持关注但不施加压力。',
  },
}

export default function DailyQuiz() {
  const [showAnswers, setShowAnswers] = useState({})

  const toggleAnswer = (section, id) => {
    setShowAnswers(prev => {
      const key = `${section}_${id}`
      return { ...prev, [key]: !prev[key] }
    })
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📝 辅导员素质能力大赛每日练习</h1>
      <div className={styles.toolbar}>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          每日更新：10道单选 + 10道填空 + 1道案例分析 + 1道谈心谈话
        </p>
        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{TODAY_QUIZ.date}</span>
      </div>

      {/* 单选 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>一、单项选择题（10题）</h3>
          {TODAY_QUIZ.choice.map(q => (
            <div key={q.id} className={styles.question}>
              <p>{q.id}. {q.q}</p>
              <div className={styles.options}>
                {q.options.map(o => <span key={o} className={styles.option}>{o}</span>)}
              </div>
              <button className={styles.btnSm} onClick={() => toggleAnswer('choice', q.id)} style={{ marginTop: 6 }}>
                {showAnswers[`choice_${q.id}`] ? '隐藏答案' : '查看答案'}
              </button>
              {showAnswers[`choice_${q.id}`] && <div className={styles.answer}>✅ {q.answer}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* 填空 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>二、填空题（10题）</h3>
          {TODAY_QUIZ.fill.map(q => (
            <div key={q.id} className={styles.question}>
              <p>{q.id}. {q.q}</p>
              <button className={styles.btnSm} onClick={() => toggleAnswer('fill', q.id)} style={{ marginTop: 4 }}>
                {showAnswers[`fill_${q.id}`] ? '隐藏答案' : '查看答案'}
              </button>
              {showAnswers[`fill_${q.id}`] && <div className={styles.answer}>✅ {q.answer}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* 案例分析 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>三、案例分析</h3>
          <p className={styles.caseStudy}><strong>题目：</strong>{TODAY_QUIZ.caseStudy.content}</p>
          <button className={styles.btnSm} onClick={() => toggleAnswer('case', 1)}>
            {showAnswers['case_1'] ? '隐藏参考思路' : '查看参考思路'}
          </button>
          {showAnswers['case_1'] && <div className={styles.caseAnswer}>{TODAY_QUIZ.caseStudy.reference}</div>}
        </div>
      </div>

      {/* 谈心谈话 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>四、谈心谈话</h3>
          <p className={styles.caseStudy}><strong>情景：</strong>{TODAY_QUIZ.talkScenario.content}</p>
          <button className={styles.btnSm} onClick={() => toggleAnswer('talk', 1)}>
            {showAnswers['talk_1'] ? '隐藏参考思路' : '查看参考思路'}
          </button>
          {showAnswers['talk_1'] && <div className={styles.caseAnswer}>{TODAY_QUIZ.talkScenario.reference}</div>}
        </div>
      </div>

      <div className={styles.note}>
        💡 题库每日更新。建议每日完成练习后，将错题记录归档至"02 素质能力与学习晋升 → 辅导员素能大赛 → 案例分析库"。
      </div>
    </div>
  )
}
