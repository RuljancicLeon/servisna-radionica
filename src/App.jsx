import { Navigate, Route, Routes } from 'react-router'
import DevicesPage from './pages/DevicesPage.jsx'

const App = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/devices" replace />} />
    <Route path="/devices" element={<DevicesPage />} />
  </Routes>
)

export default App
