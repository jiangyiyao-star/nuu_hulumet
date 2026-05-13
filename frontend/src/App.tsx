import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layout/AppLayout'
import { DiagnosisPage } from './pages/DiagnosisPage'
import { HomePage } from './pages/HomePage'
import { ReportPage } from './pages/ReportPage'
import { SurgeryPage } from './pages/SurgeryPage'
import { TrainingPage } from './pages/TrainingPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="diagnosis" element={<DiagnosisPage />} />
          <Route path="surgery" element={<SurgeryPage />} />
          <Route path="report" element={<ReportPage />} />
          <Route path="training" element={<TrainingPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
