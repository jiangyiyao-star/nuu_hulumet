import { useState } from 'react'

type LevelFilter = 'all' | 'basic' | 'intermediate' | 'advanced'

const FILTERS: { id: LevelFilter; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'basic', label: '基础' },
  { id: 'intermediate', label: '中级' },
  { id: 'advanced', label: '高级' },
]

export function TrainingPage() {
  const [level, setLevel] = useState<LevelFilter>('all')

  return (
    <main className="main-content training-page">
      <header className="top-bar">
        <div className="page-title">
          <h1>培训仿真系统</h1>
          <p className="subtitle">虚拟手术培训与病例学习平台</p>
        </div>
        <div className="user-progress">
          <span className="progress-label">我的学习进度</span>
          <div className="progress-bar-mini">
            <div className="progress-fill-mini" style={{ width: '45%' }} />
          </div>
          <span className="progress-value">45% 完成</span>
        </div>
      </header>

      <div className="training-layout">
        <section className="courses-panel">
          <div className="panel-header">
            <h3>培训课程</h3>
            <div className="course-filter">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-btn${level === f.id ? ' active' : ''}`}
                  onClick={() => setLevel(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="courses-list">
            <CourseCard
              level="basic"
              levelFilter={level}
              title="肛瘘基础知识"
              desc="了解肛瘘的解剖结构、分类标准、临床表现"
              duration="2小时"
              lessons="6节"
              progress={100}
              status="completed"
              actionLabel="复习"
            />
            <CourseCard
              level="basic"
              levelFilter={level}
              title="MRI影像解读"
              desc="学习肛瘘MRI影像的特征识别与判读技巧"
              duration="3小时"
              lessons="8节"
              progress={100}
              status="completed"
              actionLabel="复习"
            />
            <CourseCard
              level="intermediate"
              levelFilter={level}
              title="挂线引流术实操"
              desc="VR模拟挂线引流术的操作步骤与技巧训练"
              duration="4小时"
              lessons="10节"
              progress={35}
              status="in-progress"
              actionLabel="继续学习"
              cardClass="in-progress"
            />
            <CourseCard
              level="intermediate"
              levelFilter={level}
              title="推移瓣修补术实操"
              desc="学习推移瓣技术的VR模拟训练"
              duration="3小时"
              lessons="8节"
              progress={0}
              status="pending"
              actionLabel="开始学习"
            />
            <CourseCard
              level="advanced"
              levelFilter={level}
              title="高位复杂性肛瘘综合手术"
              desc="复杂病例的综合手术技能训练与考核"
              duration="6小时"
              lessons="12节"
              status="locked"
              locked
            />
            <CourseCard
              level="advanced"
              levelFilter={level}
              title="术中并发症处理"
              desc="模拟术中突发情况的应急处理训练"
              duration="4小时"
              lessons="10节"
              status="locked"
              locked
            />
          </div>
        </section>

        <div className="training-right">
          <section className="vr-panel">
            <div className="panel-header">
              <h3>VR手术模拟器</h3>
              <span className="vr-status ready">设备就绪</span>
            </div>
            <div className="vr-content">
              <div className="vr-visual">
                <div className="vr-placeholder">
                  <div className="vr-icon">🎮</div>
                  <span className="vr-text">VR设备连接提示</span>
                </div>
              </div>
              <div className="vr-info">
                {['高仿真3D解剖结构模拟', '触觉反馈系统支持', '实时操作评分反馈', '多种手术场景可选'].map(
                  (text) => (
                    <div key={text} className="vr-feature">
                      <span className="feature-icon">✓</span>
                      <span className="feature-text">{text}</span>
                    </div>
                  ),
                )}
              </div>
              <div className="vr-actions">
                <button type="button" className="vr-btn primary">
                  <span>启动VR模拟器</span>
                  <span className="btn-arrow">→</span>
                </button>
                <button type="button" className="vr-btn">
                  设备配置
                </button>
              </div>
            </div>
          </section>

          <section className="cases-panel">
            <div className="panel-header">
              <h3>经典病例库</h3>
              <button type="button" className="view-all-btn">
                查看全部 →
              </button>
            </div>
            <div className="cases-grid">
              <div className="case-card">
                <div className="case-type">括约肌间型</div>
                <div className="case-id">AF-2025-0012</div>
                <div className="case-desc">典型案例，适合初学者</div>
                <div className="case-actions">
                  <button type="button" className="case-btn">
                    查看
                  </button>
                  <button type="button" className="case-btn">
                    下载
                  </button>
                </div>
              </div>
              <div className="case-card">
                <div className="case-type">经括约肌型</div>
                <div className="case-id">AF-2025-0034</div>
                <div className="case-desc">中等难度，推荐学习</div>
                <div className="case-actions">
                  <button type="button" className="case-btn">
                    查看
                  </button>
                  <button type="button" className="case-btn">
                    下载
                  </button>
                </div>
              </div>
              <div className="case-card featured">
                <div className="case-type">高位复杂性</div>
                <div className="case-id">AF-2025-0089</div>
                <div className="case-desc">经典复杂病例，教学示范</div>
                <div className="case-badge">精选</div>
                <div className="case-actions">
                  <button type="button" className="case-btn primary">
                    查看
                  </button>
                  <button type="button" className="case-btn">
                    下载
                  </button>
                </div>
              </div>
              <div className="case-card">
                <div className="case-type">马蹄型</div>
                <div className="case-id">AF-2025-0105</div>
                <div className="case-desc">特殊类型，进阶学习</div>
                <div className="case-actions">
                  <button type="button" className="case-btn">
                    查看
                  </button>
                  <button type="button" className="case-btn">
                    下载
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="history-panel">
            <div className="panel-header">
              <h3>最近学习记录</h3>
            </div>
            <div className="history-list">
              <div className="history-item">
                <div className="history-time">2026-05-09 08:30</div>
                <div className="history-content">
                  <span className="history-course">挂线引流术实操</span>
                  <span className="history-action">完成第4节课程</span>
                </div>
                <div className="history-score">
                  <span className="score-value">85分</span>
                </div>
              </div>
              <div className="history-item">
                <div className="history-time">2026-05-08 14:15</div>
                <div className="history-content">
                  <span className="history-course">MRI影像解读</span>
                  <span className="history-action">完成全部课程</span>
                </div>
                <div className="history-score">
                  <span className="score-value good">92分</span>
                </div>
              </div>
              <div className="history-item">
                <div className="history-time">2026-05-08 10:00</div>
                <div className="history-content">
                  <span className="history-course">肛瘘基础知识</span>
                  <span className="history-action">完成全部课程</span>
                </div>
                <div className="history-score">
                  <span className="score-value good">88分</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

type CourseCardProps = {
  level: 'basic' | 'intermediate' | 'advanced'
  levelFilter: LevelFilter
  title: string
  desc: string
  duration: string
  lessons: string
  progress?: number
  status: 'completed' | 'in-progress' | 'pending' | 'locked'
  actionLabel?: string
  cardClass?: string
  locked?: boolean
}

function CourseCard({
  level,
  levelFilter,
  title,
  desc,
  duration,
  lessons,
  progress = 0,
  status,
  actionLabel,
  cardClass = '',
  locked: lockedProp,
}: CourseCardProps) {
  const locked = lockedProp || status === 'locked'
  const hidden = levelFilter !== 'all' && levelFilter !== level
  if (hidden) return null

  const levelLabel = level === 'basic' ? '基础' : level === 'intermediate' ? '中级' : '高级'
  const statusLabel =
    status === 'completed'
      ? '已完成'
      : status === 'in-progress'
        ? '学习中'
        : status === 'pending'
          ? '待开始'
          : '需完成中级'

  return (
    <div className={`course-card ${level} ${cardClass}`.trim()}>
      <div className="course-header">
        <span className={`course-level ${level}`}>{levelLabel}</span>
        <span className={`course-status ${status}`}>{statusLabel}</span>
      </div>
      <div className="course-body">
        <h4 className="course-title">{title}</h4>
        <p className="course-desc">{desc}</p>
        <div className="course-meta">
          <span className="meta-duration">时长: {duration}</span>
          <span className="meta-lessons">课程: {lessons}</span>
        </div>
      </div>
      {locked ? (
        <div className="course-footer locked">
          <div className="lock-icon">🔒</div>
          <span className="lock-text">完成中级课程后解锁</span>
        </div>
      ) : (
        <div className="course-footer">
          <div className="course-progress">
            <div className="progress-bar-course">
              <div className="progress-fill-course" style={{ width: `${progress}%` }} />
            </div>
            <span>{progress}%</span>
          </div>
          <button type="button" className={`course-btn ${status === 'completed' ? 'review' : status === 'in-progress' ? 'continue' : 'start'}`}>
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  )
}
