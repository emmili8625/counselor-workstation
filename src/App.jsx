import { Routes, Route } from 'react-router-dom'
import Shell from './layout/Shell'
import Dashboard from './pages/Dashboard'
import DocumentArchive from './pages/category1/DocumentArchive'
import WorkReport from './pages/category1/WorkReport'
import MeetingMinutes from './pages/category1/MeetingMinutes'
import CompetitionGuide from './pages/category1/CompetitionGuide'
import Competency from './pages/category1/Competency'
import StudentData from './pages/category1/StudentData'
import RedBookOps from './pages/category1/RedBookOps'
import ContentCreation from './pages/category1/ContentCreation'
import TeachingAssistant from './pages/category1/TeachingAssistant'
import TemplateLibrary from './pages/category1/TemplateLibrary'
import TalkRecords from './pages/category2/TalkRecords'
import EmploymentData from './pages/category2/EmploymentData'
import StudentAnalysis from './pages/category2/StudentAnalysis'
import DormCheck from './pages/category2/DormCheck'
import AutoReminders from './pages/category3/AutoReminders'
import SkillLinks from './pages/category3/SkillLinks'
import DailyNews from './pages/category3/DailyNews'
import DailyPolicy from './pages/category3/DailyPolicy'
import DailyQuiz from './pages/category3/DailyQuiz'

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        {/* Category 1: 文档归档 — 01-09 复用 DocumentArchive */}
        <Route path="/category1/01/:sub?" element={<DocumentArchive categoryId="01" title="思想理论教育和价值引领" />} />
        <Route path="/category1/02/:sub?" element={<DocumentArchive categoryId="02" title="党团和班级建设" />} />
        <Route path="/category1/03/:sub?" element={<DocumentArchive categoryId="03" title="学风建设" />} />
        <Route path="/category1/04/:sub?" element={<DocumentArchive categoryId="04" title="学生日常事务管理" />} />
        <Route path="/category1/05/:sub?" element={<DocumentArchive categoryId="05" title="心理健康教育与咨询" sensitive />} />
        <Route path="/category1/06/:sub?" element={<DocumentArchive categoryId="06" title="网络思想政治教育" sensitive />} />
        <Route path="/category1/07/:sub?" element={<DocumentArchive categoryId="07" title="校园危机事件应对" sensitive />} />
        <Route path="/category1/08/:sub?" element={<DocumentArchive categoryId="08" title="职业规划与就业创业指导" />} />
        <Route path="/category1/09/:sub?" element={<DocumentArchive categoryId="09" title="理论和实践研究" />} />
        {/* Category 1 特殊页面 */}
        <Route path="/category1/work-report" element={<WorkReport />} />
        <Route path="/category1/meeting-minutes" element={<MeetingMinutes />} />
        <Route path="/category1/competition" element={<CompetitionGuide />} />
        <Route path="/category1/competency" element={<Competency />} />
        <Route path="/category1/student-data" element={<StudentData />} />
        <Route path="/category1/redbook" element={<RedBookOps />} />
        <Route path="/category1/content" element={<ContentCreation />} />
        <Route path="/category1/teaching" element={<TeachingAssistant />} />
        <Route path="/category1/templates" element={<TemplateLibrary />} />
        {/* Category 2: 学生数据工具 */}
        <Route path="/category2/talk-records" element={<TalkRecords />} />
        <Route path="/category2/employment" element={<EmploymentData />} />
        <Route path="/category2/student-analysis" element={<StudentAnalysis />} />
        <Route path="/category2/dorm-check" element={<DormCheck />} />
        {/* Category 3: 快捷工具 */}
        <Route path="/category3/reminders" element={<AutoReminders />} />
        <Route path="/category3/skills" element={<SkillLinks />} />
        <Route path="/category3/news" element={<DailyNews />} />
        <Route path="/category3/policy" element={<DailyPolicy />} />
        <Route path="/category3/quiz" element={<DailyQuiz />} />
      </Routes>
    </Shell>
  )
}
