export function HomePage() {
  return (
    <main className="main-content">
      <header className="top-bar">
        <div className="page-title">
          <h1>系统首页</h1>
          <p className="subtitle">高位复杂性肛瘘AI辅助诊断系统</p>
        </div>
        <div className="user-info">
          <span className="user-name">医生工作站</span>
          <div className="user-avatar">👨‍⚕️</div>
        </div>
      </header>

      <section className="upload-section">
        <div className="upload-container">
          <div className="upload-icon">
            <svg width="80" height="80" viewBox="0 0 80 80" aria-hidden>
              <circle cx="40" cy="40" r="38" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
              <path d="M40 25 L40 55" stroke="white" strokeWidth="3" />
              <path d="M25 40 L40 25 L55 40" stroke="white" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <h2 className="upload-title">上传 DICOM 影像</h2>
          <p className="upload-desc">拖拽文件或点击选择 MRI 影像数据</p>
          <div className="upload-btn-group">
            <button type="button" className="upload-btn primary">
              <span>选择文件</span>
              <span className="btn-arrow">→</span>
            </button>
            <button type="button" className="upload-btn secondary">
              <span>批量上传</span>
            </button>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <div className="stat-value">127</div>
          <div className="stat-label">今日处理病例</div>
          <div className="stat-trend">+12% ↑</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">0.82</div>
          <div className="stat-label">平均 Dice 系数</div>
          <div className="stat-trend">稳定</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">8.5s</div>
          <div className="stat-label">平均处理时间</div>
          <div className="stat-trend">-2s ↓</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">94.6%</div>
          <div className="stat-label">诊断准确率</div>
          <div className="stat-trend">达标</div>
        </div>
      </section>

      <section className="recent-cases">
        <div className="section-header">
          <h3>最近病例</h3>
          <div className="filter-group">
            <input type="search" placeholder="搜索病例..." className="search-input" />
            <select className="filter-select" defaultValue="all">
              <option value="all">全部状态</option>
              <option value="done">已完成</option>
              <option value="proc">处理中</option>
              <option value="review">待审核</option>
            </select>
          </div>
        </div>
        <div className="cases-table">
          <div className="table-header">
            <span>病例编号</span>
            <span>患者信息</span>
            <span>上传时间</span>
            <span>诊断结果</span>
            <span>状态</span>
            <span>操作</span>
          </div>
          <div className="table-row">
            <span className="case-id">AF-2026-0427</span>
            <span>张XX / 男 / 45岁</span>
            <span>2026-05-09 09:32</span>
            <span>经括约肌型 / 中度</span>
            <span className="status completed">已完成</span>
            <button type="button" className="action-btn">
              查看 →
            </button>
          </div>
          <div className="table-row">
            <span className="case-id">AF-2026-0426</span>
            <span>李XX / 女 / 38岁</span>
            <span>2026-05-09 08:15</span>
            <span>括约肌间型 / 轻度</span>
            <span className="status completed">已完成</span>
            <button type="button" className="action-btn">
              查看 →
            </button>
          </div>
          <div className="table-row">
            <span className="case-id">AF-2026-0425</span>
            <span>王XX / 男 / 52岁</span>
            <span>2026-05-09 07:48</span>
            <span>分析中...</span>
            <span className="status processing">处理中</span>
            <button type="button" className="action-btn disabled">
              等待
            </button>
          </div>
          <div className="table-row">
            <span className="case-id">AF-2026-0424</span>
            <span>赵XX / 男 / 61岁</span>
            <span>2026-05-08 16:20</span>
            <span>高位复杂性 / 重度</span>
            <span className="status review">待审核</span>
            <button type="button" className="action-btn">
              审核 →
            </button>
          </div>
        </div>
      </section>

      <section className="system-panel">
        <h3>系统状态</h3>
        <div className="status-grid">
          <div className="status-item">
            <div className="status-icon">🧠</div>
            <div className="status-info">
              <span className="status-name">nnU-Net 分割引擎</span>
              <span className="status-value">运行正常</span>
            </div>
          </div>
          <div className="status-item">
            <div className="status-icon">🔬</div>
            <div className="status-info">
              <span className="status-name">Hulu-Med 推理引擎</span>
              <span className="status-value">运行正常</span>
            </div>
          </div>
          <div className="status-item">
            <div className="status-icon">💾</div>
            <div className="status-info">
              <span className="status-name">GPU 内存占用</span>
              <span className="status-value">12.4 GB / 24 GB</span>
            </div>
          </div>
          <div className="status-item">
            <div className="status-icon">📊</div>
            <div className="status-info">
              <span className="status-name">队列等待数</span>
              <span className="status-value">2 例</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
