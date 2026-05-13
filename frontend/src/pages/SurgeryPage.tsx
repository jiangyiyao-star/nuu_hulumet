import { Link } from 'react-router-dom'
import { useState } from 'react'

type PathId = 'A' | 'B' | 'C'

export function SurgeryPage() {
  const [path, setPath] = useState<PathId>('A')

  return (
    <main className="main-content surgery-page">
      <header className="top-bar">
        <div className="page-title">
          <h1>手术规划</h1>
          <p className="subtitle">基于诊断结果生成个性化手术方案</p>
        </div>
        <div className="action-group">
          <button type="button" className="top-btn">
            导出规划
          </button>
          <button type="button" className="top-btn primary">
            开始模拟 →
          </button>
        </div>
      </header>

      <div className="surgery-layout">
        <section className="surgery-3d-panel">
          <div className="panel-header">
            <h3>三维手术路径规划</h3>
            <div className="path-controls">
              {(['A', 'B', 'C'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`path-btn${path === id ? ' active' : ''}`}
                  onClick={() => setPath(id)}
                >
                  路径 {id}
                </button>
              ))}
            </div>
          </div>

          <div className="surgery-viewer">
            <div className="surgery-model">
              <div className="model-container surgery-mode">
                <div className="model-body">
                  <div className="body-outline-surgery" />
                  <div className="fistula-tract-surgery" />
                  <div className="internal-opening-surgery" />
                  <div className="abscess-cavity-surgery" />
                  <div className={`surgery-path${path === 'A' ? ' active' : ''}`}>
                    <div className="path-line" />
                    <div className="path-points">
                      <div className="path-point entry">入口点</div>
                      <div className="path-point mid">关键点</div>
                      <div className="path-point end">终点</div>
                    </div>
                  </div>
                </div>

                <div className="risk-overlay">
                  <div className="risk-high" style={{ top: '28%', left: '58%', width: 20, height: 20 }} />
                  <div className="risk-medium" style={{ top: '40%', left: '48%', width: 30, height: 25 }} />
                </div>
              </div>
            </div>

            <div className="surgery-controls">
              <div className="control-group">
                <span className="control-label">旋转:</span>
                <button type="button" className="control-btn">
                  ←
                </button>
                <button type="button" className="control-btn">
                  →
                </button>
              </div>
              <div className="control-group">
                <span className="control-label">视图:</span>
                <button type="button" className="control-btn active">
                  正面
                </button>
                <button type="button" className="control-btn">
                  侧面
                </button>
                <button type="button" className="control-btn">
                  俯视
                </button>
              </div>
              <div className="control-group">
                <span className="control-label">显示:</span>
                <button type="button" className="control-btn active">
                  全部
                </button>
                <button type="button" className="control-btn">
                  仅瘘管
                </button>
                <button type="button" className="control-btn">
                  仅风险
                </button>
              </div>
            </div>
          </div>

          <div className="risk-legend">
            <div className="legend-item">
              <div className="legend-color high-risk" />
              <span>高风险区域（括约肌）</span>
            </div>
            <div className="legend-item">
              <div className="legend-color medium-risk" />
              <span>中等风险区域</span>
            </div>
            <div className="legend-item">
              <div className="legend-color low-risk" />
              <span>低风险区域</span>
            </div>
            <div className="legend-item">
              <div className="legend-color path-color" />
              <span>建议手术路径</span>
            </div>
          </div>
        </section>

        <section className="surgery-detail-panel">
          <div className="plan-header">
            <h3>手术方案详情</h3>
            <span className="plan-tag selected">
              路径 {path} - 改良挂线引流术
            </span>
          </div>

          <div className="plan-section">
            <h4>方案概述</h4>
            <div className="plan-summary">
              <p>
                适用于经括约肌型肛瘘，保留括约肌功能的同时处理瘘管。通过挂线引流，使瘘管逐渐愈合，降低括约肌损伤风险。
              </p>
            </div>
          </div>

          <div className="plan-section">
            <h4>手术关键步骤</h4>
            <div className="steps-list">
              {[
                ['01', '定位内口', '根据MRI定位，在齿状线后方6点位确认内口位置'],
                ['02', '探查瘘管', '沿瘘管走向探查，确认后外侧走向及脓腔位置'],
                ['03', '放置挂线', '将橡皮筋穿过瘘管，适度收紧，保留括约肌'],
                ['04', '引流脓腔', '对坐骨肛门窝脓腔进行引流处理'],
                ['05', '术后管理', '定期换药，逐渐收紧挂线，促进瘘管愈合'],
              ].map(([num, title, desc]) => (
                <div key={num} className="step-item">
                  <div className="step-number">{num}</div>
                  <div className="step-content">
                    <span className="step-title">{title}</span>
                    <span className="step-desc">{desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="plan-section">
            <h4>风险评估</h4>
            <div className="risk-assessment">
              <div className="risk-item">
                <div className="risk-bar">
                  <div className="risk-fill low" style={{ width: '15%' }} />
                </div>
                <div className="risk-info">
                  <span className="risk-name">括约肌损伤风险</span>
                  <span className="risk-value low">低 (15%)</span>
                </div>
              </div>
              <div className="risk-item">
                <div className="risk-bar">
                  <div className="risk-fill medium" style={{ width: '35%' }} />
                </div>
                <div className="risk-info">
                  <span className="risk-name">复发风险</span>
                  <span className="risk-value medium">中等 (35%)</span>
                </div>
              </div>
              <div className="risk-item">
                <div className="risk-bar">
                  <div className="risk-fill low" style={{ width: '10%' }} />
                </div>
                <div className="risk-info">
                  <span className="risk-name">感染风险</span>
                  <span className="risk-value low">低 (10%)</span>
                </div>
              </div>
              <div className="risk-item">
                <div className="risk-bar">
                  <div className="risk-fill medium" style={{ width: '25%' }} />
                </div>
                <div className="risk-info">
                  <span className="risk-name">愈合时间</span>
                  <span className="risk-value medium">中等 (4-6周)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="plan-section">
            <h4>方案对比分析</h4>
            <div className="comparison-table">
              <div className="comparison-header">
                <span />
                <span className="path-name active">路径 A</span>
                <span className="path-name">路径 B</span>
                <span className="path-name">路径 C</span>
              </div>
              <div className="comparison-row">
                <span className="row-label">手术方式</span>
                <span className="row-value active">挂线引流</span>
                <span className="row-value">推移瓣</span>
                <span className="row-value">LIFT术</span>
              </div>
              <div className="comparison-row">
                <span className="row-label">括约肌损伤</span>
                <span className="row-value active low-risk">低</span>
                <span className="row-value low-risk">极低</span>
                <span className="row-value low-risk">无</span>
              </div>
              <div className="comparison-row">
                <span className="row-label">复发率</span>
                <span className="row-value active">35%</span>
                <span className="row-value">40%</span>
                <span className="row-value">30%</span>
              </div>
              <div className="comparison-row">
                <span className="row-label">适用性</span>
                <span className="row-value active best">最适合</span>
                <span className="row-value">适合</span>
                <span className="row-value">一般</span>
              </div>
              <div className="comparison-row">
                <span className="row-label">愈合时间</span>
                <span className="row-value active">4-6周</span>
                <span className="row-value">3-4周</span>
                <span className="row-value">2-3周</span>
              </div>
            </div>
          </div>

          <div className="plan-section warning">
            <h4>术中关键注意点</h4>
            <div className="warning-cards">
              <div className="warning-card">
                <div className="warning-icon">⚠</div>
                <div className="warning-content">
                  <span className="warning-title">内口位置确认</span>
                  <span className="warning-desc">
                    MRI显示内口在6点位，术中需用探针仔细确认，避免遗漏支管
                  </span>
                </div>
              </div>
              <div className="warning-card">
                <div className="warning-icon">⚠</div>
                <div className="warning-content">
                  <span className="warning-title">脓腔引流充分</span>
                  <span className="warning-desc">脓腔体积12.5mL较大，需确保引流充分，预防假性愈合</span>
                </div>
              </div>
              <div className="warning-card">
                <div className="warning-icon">✓</div>
                <div className="warning-content">
                  <span className="warning-title">括约肌保护</span>
                  <span className="warning-desc">瘘管穿过外括约肌，挂线张力适中，避免过度切割</span>
                </div>
              </div>
            </div>
          </div>

          <div className="plan-section">
            <h4>术后预后预测</h4>
            <div className="prognosis-chart">
              <div className="chart-row">
                <span className="chart-label">愈合成功率</span>
                <div className="chart-bar">
                  <div className="chart-fill success" style={{ width: '85%' }} />
                  <span className="chart-value">85%</span>
                </div>
              </div>
              <div className="chart-row">
                <span className="chart-label">功能保留率</span>
                <div className="chart-bar">
                  <div className="chart-fill good" style={{ width: '92%' }} />
                  <span className="chart-value">92%</span>
                </div>
              </div>
              <div className="chart-row">
                <span className="chart-label">满意度预测</span>
                <div className="chart-bar">
                  <div className="chart-fill good" style={{ width: '88%' }} />
                  <span className="chart-value">88%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="plan-actions">
            <button type="button" className="plan-btn primary">
              <span>开始VR模拟</span>
              <span className="btn-arrow">→</span>
            </button>
            <button type="button" className="plan-btn">
              导出规划文档
            </button>
            <Link to="/diagnosis" className="plan-btn" style={{ textDecoration: 'none' }}>
              返回诊断
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
