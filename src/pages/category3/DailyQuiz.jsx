import { useState } from 'react'
import styles from './Category3.module.css'

const TODAY_QUIZ = {
  date: new Date().toISOString().slice(0, 10),
  choice: [
    { id: 1, q: '高校学生勤工助学岗位薪酬原则上不低于当地最低小时工资的？', options: ['A. 80%', 'B. 90%', 'C. 100%', 'D. 120%'], answer: 'C. 100%' },
    { id: 2, q: '"三全育人"的具体内容是？', options: ['A. 全员、全过程、全方位', 'B. 全校、全院、全系', 'C. 课堂、宿舍、网络', 'D. 教师、辅导员、班主任'], answer: 'A. 全员、全过程、全方位' },
    { id: 3, q: '辅导员工作的根本任务是？', options: ['A. 管理学生日常事务', 'B. 立德树人', 'C. 组织校园活动', 'D. 处理紧急事件'], answer: 'B. 立德树人' },
    { id: 4, q: '辅导员与学生的配比原则上不低于？', options: ['A. 1:100', 'B. 1:200', 'C. 1:300', 'D. 1:500'], answer: 'B. 1:200' },
    { id: 5, q: '"三微一端"指微博、微信、微视频和？', options: ['A. 客户端', 'B. 服务端', 'C. 教师端', 'D. 学生端'], answer: 'A. 客户端' },
    { id: 6, q: '高校辅导员"三进"工作指走进课堂、走进宿舍、走进？', options: ['A. 图书馆', 'B. 食堂', 'C. 网络', 'D. 操场'], answer: 'C. 网络' },
    { id: 7, q: '大学生心理健康教育的工作方针是？', options: ['A. 教育为主，治疗为辅', 'B. 预防为主，教育为辅', 'C. 预防为主、关口前移', 'D. 干预为主，教育为辅'], answer: 'C. 预防为主、关口前移' },
    { id: 8, q: '国家奖学金奖励标准为每人每年多少元？', options: ['A. 5000元', 'B. 8000元', 'C. 10000元', 'D. 12000元'], answer: 'B. 8000元' },
    { id: 9, q: '高校辅导员与学生开展深度辅导的比例应覆盖所带学生的？', options: ['A. 30%以上', 'B. 50%以上', 'C. 80%以上', 'D. 100%'], answer: 'D. 100%' },
    { id: 10, q: '高校学生就业"三精准"服务指精准推荐、精准指导和？', options: ['A. 精准帮扶', 'B. 精准培养', 'C. 精准追踪', 'D. 精准评估'], answer: 'A. 精准帮扶' },
  ],
  fill: [
    { q: '高校学生党员发展工作坚持"控制总量、______、提高质量、发挥作用"十六字方针。', answer: '优化结构' },
    { q: '辅导员是开展大学生思想政治教育的______力量。', answer: '骨干' },
    { q: '大学生心理健康教育的"四级"预警网络包括：学校、院系、______、宿舍。', answer: '班级' },
    { q: '《普通高等学校学生管理规定》明确，学生对处分决定有异议的，可在接到处分决定书之日起______日内提出书面申诉。', answer: '10' },
    { q: '辅导员工作职责包含______大方面。', answer: '九' },
    { q: '家庭经济困难学生认定工作的基本原则是：坚持实事求是与______相结合。', answer: '客观公平' },
    { q: '"挑战杯"全国大学生课外学术科技作品竞赛每______年举办一届。', answer: '两' },
    { q: '发展党员工作的总要求是：控制总量、优化结构、______、发挥作用。', answer: '提高质量' },
    { q: '国家助学金平均资助标准为每生每年______元。', answer: '3300' },
    { q: '高校学生党建工作要坚持把______放在首位。', answer: '政治标准' },
  ],
  caseStudy: {
    title: '案例分析',
    content: '大四学生小王面试屡次失败，出现严重的就业焦虑，失眠、食欲下降，对找工作产生恐惧心理，甚至拒绝参加后续面试。',
    question: '作为辅导员，如何处理？',
    reference: '参考思路：\n1. 立即谈心谈话，建立信任关系。选择安静环境，先倾听不评判；\n2. 共情回应——理解就业压力是普遍现象，肯定其之前的努力；\n3. 帮助分析面试失败原因（简历？面试技巧？岗位匹配度？），制定改进计划；\n4. 链接学校就业指导中心资源——模拟面试、简历优化、岗位推荐；\n5. 评估心理健康状况——如持续失眠、食欲下降超过2周，建议转介心理咨询中心；\n6. 联系家长——了解家庭支持情况，争取家长理解配合；\n7. 纳入重点关注名单，每周跟进，直至状态好转。',
  },
  talkScenario: {
    title: '谈心谈话',
    content: '小王（化名），大四，因就业压力导致失眠焦虑，对求职产生恐惧。',
    question: '请模拟辅导员与小王的谈心谈话。',
    reference: '参考要点：\n开场："小王，最近看你精神状态不太好，老师很担心你。今天不聊工作，就想跟你随便聊聊天，可以吗？"\n倾听："最近面试情况怎么样？遇到什么困难了吗？可以跟老师说说。"\n共情："求职过程确实很磨人，我当年找工作也是投了几十份简历才有回音。你这不是能力问题，是还没找到对的方法和方向。"\n行动："我们一起看看你的简历和面试表现，找个突破口。学校就业中心有专业的面试辅导，我帮你预约一个。"\n心理："如果最近睡眠一直不好，我们可以去学校心理咨询中心坐坐，那里的老师比我们专业，聊一聊会舒服很多。这不丢人，很多同学都去。"\n约定："下周这个时间我们再见一次，带着你改好的简历来，好吗？"',
  },
}

export default function DailyQuiz() {
  const [showAnswers, setShowAnswers] = useState({})
  const [userInputs, setUserInputs] = useState({})

  const toggleAnswer = (section, id) => {
    setShowAnswers(prev => {
      const key = `${section}_${id}`
      return { ...prev, [key]: !prev[key] }
    })
  }

  const handleInput = (section, id, value) => {
    setUserInputs(prev => ({ ...prev, [`${section}_${id}`]: value }))
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>📝 辅导员素质能力大赛每日练习</h1>
      <div className={styles.toolbar}>
        <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          每日更新 · 10单选 + 10填空 + 1案例分析 + 1谈心谈话 · 题库共 34 道单选、31 道填空、7 道案例分析、7 道谈心谈话，每日随机抽取
        </p>
        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{TODAY_QUIZ.date}</span>
      </div>

      {/* 单选题 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>一、单项选择题（10题）</h3>
          {TODAY_QUIZ.choice.map(q => (
            <div key={q.id} className={styles.question}>
              <p>{q.id}. {q.q}</p>
              <div className={styles.options}>
                {q.options.map(o => (
                  <label key={o} className={styles.option} style={{ display: 'block', padding: '3px 0', cursor: 'pointer' }}>
                    <input type="radio" name={`choice_${q.id}`} style={{ marginRight: 6 }} />{o}
                  </label>
                ))}
              </div>
              <button className={styles.btnSm} onClick={() => toggleAnswer('choice', q.id)} style={{ marginTop: 6 }}>
                {showAnswers[`choice_${q.id}`] ? '隐藏答案' : '查看答案'}
              </button>
              {showAnswers[`choice_${q.id}`] && <div className={styles.answer}>✅ {q.answer}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* 填空题 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>二、填空题（10题）</h3>
          {TODAY_QUIZ.fill.map((q, i) => (
            <div key={i} className={styles.question}>
              <p>{i + 1}. {q.q}</p>
              <input
                type="text"
                placeholder="请输入答案"
                value={userInputs[`fill_${i}`] || ''}
                onChange={e => handleInput('fill', i, e.target.value)}
                style={{ padding: '8px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 13, width: '100%', maxWidth: 300, marginTop: 6 }}
              />
              <button className={styles.btnSm} onClick={() => toggleAnswer('fill', i)} style={{ marginTop: 6, marginLeft: 6 }}>
                {showAnswers[`fill_${i}`] ? '隐藏答案' : '查看答案'}
              </button>
              {showAnswers[`fill_${i}`] && <div className={styles.answer}>✅ {q.answer}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* 案例分析 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>三、案例分析</h3>
          <p className={styles.caseStudy}><strong>题目：</strong>{TODAY_QUIZ.caseStudy.content}</p>
          <p style={{ fontWeight: 600, fontSize: 14, marginTop: 12 }}>? {TODAY_QUIZ.caseStudy.question}</p>
          <textarea
            placeholder="请在此输入你的分析和处理方案..."
            value={userInputs['case'] || ''}
            onChange={e => handleInput('case', 1, e.target.value)}
            rows={6}
            style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 13, marginTop: 10, resize: 'vertical', fontFamily: 'inherit' }}
          />
          <button className={styles.btnSm} onClick={() => toggleAnswer('case', 1)} style={{ marginTop: 10 }}>
            {showAnswers['case_1'] ? '隐藏参考答案' : '查看参考答案'}
          </button>
          {showAnswers['case_1'] && <div className={styles.caseAnswer}>{TODAY_QUIZ.caseStudy.reference}</div>}
        </div>
      </div>

      {/* 谈心谈话 */}
      <div className={styles.quizCard}>
        <div className={styles.quizSection}>
          <h3>四、谈心谈话</h3>
          <p style={{ fontWeight: 600, fontSize: 14 }}>🎯 {TODAY_QUIZ.talkScenario.title}</p>
          <p className={styles.caseStudy} style={{ marginTop: 6 }}>{TODAY_QUIZ.talkScenario.content}</p>
          <p style={{ fontWeight: 600, fontSize: 14, marginTop: 8 }}>? {TODAY_QUIZ.talkScenario.question}</p>
          <textarea
            placeholder="请在此输入你的谈心谈话方案..."
            value={userInputs['talk'] || ''}
            onChange={e => handleInput('talk', 1, e.target.value)}
            rows={6}
            style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 13, marginTop: 10, resize: 'vertical', fontFamily: 'inherit' }}
          />
          <button className={styles.btnSm} onClick={() => toggleAnswer('talk', 1)} style={{ marginTop: 10 }}>
            {showAnswers['talk_1'] ? '隐藏参考答案' : '查看参考答案'}
          </button>
          {showAnswers['talk_1'] && <div className={styles.caseAnswer}>{TODAY_QUIZ.talkScenario.reference}</div>}
        </div>
      </div>

      <div className={styles.note}>
        💡 备考提示：辅导员素质能力大赛分为基础知识测试、案例研讨、谈心谈话三个环节。建议每日坚持练习，将错题归档至「02 素质能力与学习晋升 → 案例分析库」。
      </div>
    </div>
  )
}
