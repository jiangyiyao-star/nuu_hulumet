export type NavItem = {
  to: string
  label: string
  icon: string
  end?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '首页', icon: '◈', end: true },
  { to: '/diagnosis', label: '诊断工作台', icon: '◉' },
  { to: '/surgery', label: '手术规划', icon: '◇' },
  { to: '/report', label: '诊断报告', icon: '▣' },
  { to: '/training', label: '培训仿真', icon: '◐' },
]
