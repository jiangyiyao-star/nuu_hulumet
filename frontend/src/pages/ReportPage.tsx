export function ReportPage() {
  return (
    <main className="main-content report-page">
      <header className="top-bar">
        <div className="page-title">
          <h1>诊断报告</h1>
          <p className="subtitle">病例编号: AF-2026-0427 | 报告生成时间: 2026-05-09 09:45</p>
        </div>
        <div className="action-group">
          <button type="button" className="top-btn">
            预览
          </button>
          <button type="button" className="top-btn">
            导出Word
          </button>
          <button type="button" className="top-btn primary">
            导出PDF →
          </button>
        </div>
      </header>

      <div className="report-container">
        <div className="report-document">
          <section className="report-header">
            <div className="report-title-section">
              <div className="report-logo">⚡ FISTULA AI</div>
              <h2 className="report-title">高位复杂性肛瘘AI辅助诊断报告</h2>
              <div className="report-meta">
                <span>报告编号: AF-2026-0427-RPT</span>
                <span>生成时间: 2026-05-09 09:45:32</span>
                <span>AI模型版本: nnU-Net v2.1 | Hulu-Med 7B</span>
              </div>
            </div>
            <div className="report-badge">
              <div className="badge-icon">◉</div>
              <div className="badge-content">
                <span className="badge-title">AI辅助诊断</span>
                <span className="badge-desc">仅供参考，最终诊断需医生确认</span>
              </div>
            </div>
          </section>

          <section className="report-section">
            <h3 className="section-title">01 患者基本信息</h3>
            <div className="patient-info-grid">
              {[
                ['病例编号', 'AF-2026-0427'],
                ['患者姓名', '张XX'],
                ['性别', '男'],
                ['年龄', '45岁'],
                ['影像类型', 'MRI (T2-weighted)'],
                ['检查日期', '2026-05-09'],
              ].map(([label, value]) => (
                <div key={label} className="info-card">
                  <div className="info-label">{label}</div>
                  <div className="info-value">{value}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="report-section">
            <h3 className="section-title">02 影像分析结果</h3>
            <div className="image-analysis-grid">
              <div className="image-panel">
                <div className="image-header">
                  <span>关键层切片影像</span>
                  <span className="image-layer">第42层 / 共80层</span>
                </div>
                <div className="image-display mri-view">
                  <div className="image-placeholder">
                    <div className="mri-sim-report">
                      <div className="annotation-overlay">
                        <div className="ann-point" style={{ top: '35%', left: '58%' }}>
                          ●
                        </div>
                        <div className="ann-region" />
                      </div>
                    </div>
                  </div>
                  <div className="image-caption">
                    <span className="caption-red">● 瘘管</span>
                    <span className="caption-green">● 内口</span>
                    <span className="caption-blue">● 脓腔</span>
                  </div>
                </div>
              </div>
              <div className="image-panel">
                <div className="image-header">
                  <span>三维分割模型</span>
                  <span className="image-view">3D视图</span>
                </div>
                <div className="image-display three-d-view">
                  <div className="image-placeholder">
                    <div className="three-d-sim-report">
                      <div className="model-mini">
                        <div className="tract-mini" />
                        <div className="opening-mini" />
                        <div className="cavity-mini" />
                      </div>
                    </div>
                  </div>
                  <div className="image-caption">
                    <span>Dice系数: 0.82</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="report-section">
            <h3 className="section-title">03 量化分析数据</h3>
            <div className="quant-table">
              <div className="table-header">
                <span>参数名称</span>
                <span>测量数值</span>
                <span>参考范围</span>
                <span>评估</span>
              </div>
              {[
                ['瘘管长度', '3.8 cm', '≤2 cm (简单)', '偏长', true],
                ['瘘管走向', '后外侧 → 上方', '-', '-', false],
                ['内口位置', '齿状线后方 6点位', '-', '-', false],
                ['内口深度', '距肛缘 4.2 cm', '≤3 cm (低位)', '高位', true],
                ['脓腔体积', '12.5 mL', '≤5 mL (小)', '较大', true],
                ['脓腔位置', '坐骨肛门窝', '-', '-', false],
              ].map(([name, val, range, status, warn]) => (
                <div key={String(name)} className="table-row">
                  <span className="param-name">{name}</span>
                  <span className="param-value">{val}</span>
                  <span className="param-range">{range}</span>
                  <span className={`param-status${warn ? ' warning' : ''}`}>{status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="report-section conclusion">
            <h3 className="section-title">04 AI诊断结论</h3>
            <div className="conclusion-box primary">
              <div className="conclusion-header">
                <span className="conclusion-icon">◉</span>
                <span className="conclusion-title">Parks分型诊断</span>
              </div>
              <div className="conclusion-content">
                <div className="diagnosis-result">
                  <span className="result-type">经括约肌型 (Trans-sphincteric)</span>
                  <span className="result-desc">
                    瘘管穿过外括约肌，位于外括约肌深部以上，属于高位复杂性肛瘘
                  </span>
                </div>
              </div>
            </div>
            <div className="conclusion-box">
              <div className="conclusion-header">
                <span className="conclusion-icon">◐</span>
                <span className="conclusion-title">严重程度评估</span>
              </div>
              <div className="conclusion-content">
                <div className="severity-display">
                  <div className="severity-bar-report">
                    <div className="severity-fill-report" style={{ width: '60%' }} />
                    <div className="severity-marker-report" style={{ left: '60%' }} />
                  </div>
                  <div className="severity-labels-report">
                    <span>轻度</span>
                    <span className="current">中度</span>
                    <span>重度</span>
                  </div>
                  <div className="severity-score">评分: 60/100</div>
                </div>
              </div>
            </div>
          </section>

          <section className="report-section">
            <h3 className="section-title">05 手术方案建议</h3>
            <div className="surgery-recommendation">
              <div className="recommend-card primary">
                <div className="recommend-header">
                  <span className="recommend-tag">推荐方案</span>
                  <span className="recommend-name">改良挂线引流术</span>
                </div>
                <div className="recommend-body">
                  <p>基于AI分析，推荐采用改良挂线引流术处理该高位复杂性肛瘘。</p>
                  <div className="recommend-points">
                    <div className="point">
                      <span className="point-icon">✓</span>
                      <span>保留括约肌功能，损伤风险低</span>
                    </div>
                    <div className="point">
                      <span className="point-icon">✓</span>
                      <span>适合经括约肌型瘘管特点</span>
                    </div>
                    <div className="point">
                      <span className="point-icon">✓</span>
                      <span>可处理高位内口及脓腔</span>
                    </div>
                  </div>
                </div>
                <div className="recommend-footer">
                  <span>括约肌损伤风险: 低 (15%)</span>
                  <span>复发风险: 中等 (35%)</span>
                  <span>愈合时间: 4-6周</span>
                </div>
              </div>
              <div className="recommend-card">
                <div className="recommend-header">
                  <span className="recommend-tag alt">备选方案</span>
                  <span className="recommend-name">推移瓣修补术 / LIFT术</span>
                </div>
                <div className="recommend-body">
                  <p>可作为备选方案，需结合患者具体情况选择。</p>
                </div>
              </div>
            </div>
            <div className="surgery-warning">
              <div className="warning-header">
                <span className="warning-icon">⚠</span>
                <span className="warning-title">术中关键注意点</span>
              </div>
              <div className="warning-list-report">
                <div className="warning-item">内口位于6点位，术中需仔细探查确认，避免遗漏支管</div>
                <div className="warning-item">脓腔较大(12.5mL)，需充分引流，预防假性愈合</div>
                <div className="warning-item">瘘管走向后外侧，注意保护周围血管神经</div>
              </div>
            </div>
          </section>

          <section className="report-section signature">
            <h3 className="section-title">06 医生确认签字</h3>
            <div className="signature-area">
              <div className="signature-row">
                <div className="signature-box">
                  <div className="signature-label">影像科医生</div>
                  <div className="signature-line" />
                  <div className="signature-date">日期: ________</div>
                </div>
                <div className="signature-box">
                  <div className="signature-label">肛肠科医生</div>
                  <div className="signature-line" />
                  <div className="signature-date">日期: ________</div>
                </div>
              </div>
              <div className="confirmation-note">
                <p>
                  本报告由AI辅助生成，仅供临床参考。最终诊断和治疗方案需由主治医生确认签字后方可执行。
                </p>
              </div>
            </div>
          </section>

          <footer className="report-footer">
            <div className="footer-info">
              <span>AI诊断系统版本: v1.0.0</span>
              <span>报告生成时间: 2026-05-09 09:45:32</span>
              <span>处理耗时: 8.2秒</span>
            </div>
            <div className="footer-note">
              <span>安徽中医药大学第二附属医院 | 高位复杂性肛瘘AI辅助诊断系统</span>
            </div>
            <div className="footer-qrcode">
              <div className="qr-placeholder">
                <span>扫码查看原始影像</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  )
}
