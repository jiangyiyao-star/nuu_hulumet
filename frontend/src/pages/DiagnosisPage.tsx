import { Link } from 'react-router-dom'
import { useState } from 'react'

const TOOLS = [
  { id: 'raw', label: '原始' },
  { id: 'seg', label: '分割叠加' },
  { id: 'ce', label: '对比增强' },
  { id: 'measure', label: '测量' },
] as const

export function DiagnosisPage() {
  const [layer, setLayer] = useState(42)
  const [activeTool, setActiveTool] = useState<(typeof TOOLS)[number]['id']>('raw')

  return (
    <main className="main-content diagnosis-page">
      <header className="top-bar">
        <div className="page-title">
          <h1>诊断工作台</h1>
          <p className="subtitle">病例编号: AF-2026-0427 | 张XX / 男 / 45岁</p>
        </div>
        <div className="action-group">
          <button type="button" className="top-btn">
            导出影像
          </button>
          <button type="button" className="top-btn primary">
            生成报告 →
          </button>
        </div>
      </header>

      <div className="diagnosis-layout">
        <section className="dicom-panel">
          <div className="panel-header">
            <h3>MRI 影像浏览器</h3>
            <span className="layer-info">
              第 {layer} 层 / 共 80 层
            </span>
          </div>

          <div className="dicom-viewer">
            <div className="dicom-image">
              <div className="mri-simulation">
                <div className="mri-crosshair" />
                <div className="mri-annotations">
                  <div className="annotation-point" style={{ top: '35%', left: '60%' }} title="内口位置">
                    <span className="point-marker green">●</span>
                  </div>
                  <div
                    className="annotation-region"
                    style={{ top: '40%', left: '45%', width: 30, height: 15 }}
                    title="瘘管"
                  >
                    <span className="region-label">瘘管</span>
                  </div>
                  <div
                    className="annotation-region blue"
                    style={{ top: '55%', left: '50%', width: 25, height: 20 }}
                    title="脓腔"
                  >
                    <span className="region-label">脓腔</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="layer-slider-container">
              <span className="slider-label">层切片</span>
              <input
                type="range"
                min={1}
                max={80}
                value={layer}
                className="layer-slider"
                onChange={(e) => setLayer(Number(e.target.value))}
                aria-label="层切片"
              />
              <span className="slider-value">{layer}</span>
            </div>
          </div>

          <div className="dicom-tools">
            {TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tool-btn${activeTool === t.id ? ' active' : ''}`}
                onClick={() => setActiveTool(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="dicom-info">
            <div className="info-row">
              <span className="info-label">序列类型:</span>
              <span className="info-value">T2-weighted</span>
            </div>
            <div className="info-row">
              <span className="info-label">分辨率:</span>
              <span className="info-value">512 × 512</span>
            </div>
            <div className="info-row">
              <span className="info-label">层间距:</span>
              <span className="info-value">2.0 mm</span>
            </div>
          </div>
        </section>

        <section className="three-d-panel">
          <div className="panel-header">
            <h3>三维分割模型</h3>
            <div className="view-controls">
              <button type="button" className="view-btn active">
                3D
              </button>
              <button type="button" className="view-btn">
                冠状面
              </button>
              <button type="button" className="view-btn">
                矢状面
              </button>
            </div>
          </div>

          <div className="three-d-viewer">
            <div className="three-d-model-placeholder">
              <div className="model-container">
                <div className="model-body">
                  <div
                    className="fistula-tract"
                    style={{
                      position: 'absolute',
                      top: '25%',
                      left: '55%',
                      width: 8,
                      height: 120,
                      background: 'linear-gradient(180deg, #ff4757, #ff6b81)',
                      borderRadius: 4,
                      transform: 'rotate(15deg)',
                    }}
                  />
                  <div
                    className="internal-opening"
                    style={{
                      position: 'absolute',
                      top: '30%',
                      left: '58%',
                      width: 12,
                      height: 12,
                      background: '#4ade80',
                      borderRadius: '50%',
                      boxShadow: '0 0 10px #4ade80',
                    }}
                  />
                  <div
                    className="abscess-cavity"
                    style={{
                      position: 'absolute',
                      top: '45%',
                      left: '52%',
                      width: 25,
                      height: 20,
                      background: 'rgba(74, 159, 255, 0.6)',
                      borderRadius: '50%',
                      border: '1px solid #4a9eff',
                    }}
                  />
                </div>
                <div className="axis-indicator">
                  <div className="axis-x">X</div>
                  <div className="axis-y">Y</div>
                  <div className="axis-z">Z</div>
                </div>
              </div>
            </div>

            <div className="rotation-controls">
              <div className="rotation-row">
                <span>X轴:</span>
                <input type="range" min={-180} max={180} defaultValue={0} className="rotation-slider" />
                <span>0°</span>
              </div>
              <div className="rotation-row">
                <span>Y轴:</span>
                <input type="range" min={-180} max={180} defaultValue={15} className="rotation-slider" />
                <span>15°</span>
              </div>
              <div className="rotation-row">
                <span>缩放:</span>
                <input type="range" min={50} max={200} defaultValue={100} className="zoom-slider" />
                <span>100%</span>
              </div>
            </div>
          </div>

          <div className="legend-section">
            <div className="legend-item">
              <div className="legend-color red" />
              <span>瘘管 (Fistula Tract)</span>
            </div>
            <div className="legend-item">
              <div className="legend-color green" />
              <span>内口 (Internal Opening)</span>
            </div>
            <div className="legend-item">
              <div className="legend-color blue" />
              <span>脓腔 (Abscess Cavity)</span>
            </div>
          </div>

          <div className="dice-score">
            <span className="dice-label">分割 Dice 系数:</span>
            <span className="dice-value">0.82</span>
            <span className="dice-status">优秀</span>
          </div>
        </section>

        <section className="diagnosis-panel">
          <div className="panel-header">
            <h3>AI 诊断结果</h3>
            <span className="ai-badge">Hulu-Med 推理</span>
          </div>

          <div className="process-status completed">
            <div className="status-icon">✓</div>
            <span>分析完成 | 耗时 8.2秒</span>
          </div>

          <div className="diagnosis-section">
            <h4>Parks 分型诊断</h4>
            <div className="result-box primary">
              <div className="result-icon">◉</div>
              <div className="result-content">
                <span className="result-title">经括约肌型 (Trans-sphincteric)</span>
                <span className="result-desc">瘘管穿过外括约肌，位于外括约肌深部以上</span>
              </div>
            </div>
          </div>

          <div className="diagnosis-section">
            <h4>严重程度评估</h4>
            <div className="severity-scale">
              <div className="scale-bar">
                <div className="scale-fill" style={{ width: '60%' }} />
                <div className="scale-marker" style={{ left: '60%' }} />
              </div>
              <div className="scale-labels">
                <span>轻度</span>
                <span>中度</span>
                <span>重度</span>
              </div>
            </div>
            <div className="severity-value">中度 (评分: 60/100)</div>
          </div>

          <div className="diagnosis-section">
            <h4>量化分析数据</h4>
            <div className="quant-data">
              <div className="data-item">
                <span className="data-label">瘘管长度:</span>
                <span className="data-value">3.8 cm</span>
              </div>
              <div className="data-item">
                <span className="data-label">瘘管走向:</span>
                <span className="data-value">后外侧 → 上方</span>
              </div>
              <div className="data-item">
                <span className="data-label">内口位置:</span>
                <span className="data-value">齿状线后方 6点位</span>
              </div>
              <div className="data-item">
                <span className="data-label">内口深度:</span>
                <span className="data-value">距肛缘 4.2 cm</span>
              </div>
              <div className="data-item">
                <span className="data-label">脓腔体积:</span>
                <span className="data-value">12.5 mL</span>
              </div>
              <div className="data-item">
                <span className="data-label">脓腔位置:</span>
                <span className="data-value">坐骨肛门窝</span>
              </div>
            </div>
          </div>

          <div className="diagnosis-section">
            <h4>手术方案建议</h4>
            <div className="surgery-options">
              <div className="option-card recommended">
                <div className="option-header">
                  <span className="option-tag">推荐</span>
                  <span className="option-name">改良挂线引流术</span>
                </div>
                <div className="option-desc">保留括约肌功能，适合经括约肌型瘘管</div>
                <div className="option-impact">
                  <span>括约肌损伤风险: 低</span>
                  <span>复发风险: 中等</span>
                </div>
              </div>
              <div className="option-card">
                <div className="option-header">
                  <span className="option-tag alternative">备选</span>
                  <span className="option-name">推移瓣修补术</span>
                </div>
                <div className="option-desc">适用于高位内口，需良好血供</div>
                <div className="option-impact">
                  <span>括约肌损伤风险: 极低</span>
                  <span>复发风险: 较高</span>
                </div>
              </div>
              <div className="option-card">
                <div className="option-header">
                  <span className="option-tag alternative">备选</span>
                  <span className="option-name">LIFT术</span>
                </div>
                <div className="option-desc">括约肌间瘘管结扎，微创选择</div>
                <div className="option-impact">
                  <span>括约肌损伤风险: 无</span>
                  <span>复发风险: 中等</span>
                </div>
              </div>
            </div>
          </div>

          <div className="diagnosis-section warning">
            <h4>⚠ 术中关键提示</h4>
            <ul className="warning-list">
              <li>内口位于6点位，术中需仔细探查确认</li>
              <li>脓腔较大，建议先行引流再处理瘘管</li>
              <li>瘘管走向后外侧，注意保护周围血管</li>
            </ul>
          </div>

          <div className="panel-actions">
            <Link to="/surgery" className="panel-btn primary" style={{ textDecoration: 'none' }}>
              <span>进入手术规划</span>
              <span className="btn-arrow">→</span>
            </Link>
            <button type="button" className="panel-btn">
              查看历史病例
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
