import Beranda from './pages/Beranda'
import {Routes, Route} from 'react-router-dom'
import DetailBerita from './pages/DetailBerita'
import Admin from './pages/Admin'
import AdminHome from './pages/AdminHome'
import Create from './pages/Create'
import News from './pages/News'
import Messages from './pages/Messages'
import ReporterPage from './pages/ReporterPage'
import Berita from './pages/Berita'
import Reporter from './pages/Reporter'
import Register from './pages/Register'
import ReporterDashboard from './pages/ReporterDashboard'
import CreateNews from './pages/CreateNews';
import DraftPage from './pages/DraftPage';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/berita/:id" element={<DetailBerita />} />

        {/* halaman admin & reporter */}
        <Route path="/Admin" element={<Admin />} />
        <Route path="/admin/AdminHome" element={<AdminHome />} />
        <Route path="/admin/Create" element={<Create />} />
        <Route path="/admin/News" element={<News />} />
        <Route path="/admin/Messages" element={<Messages />} />
        <Route path="/admin/ReporterPage" element={<ReporterPage />} />
        <Route path="/reporter" element={<Reporter />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reporter/dashboard" element={<ReporterDashboard />} />
        <Route path="/reporter/create" element={<CreateNews />} />
        <Route path="/reporter/draft" element={<DraftPage />} />
      </Routes>
    </>
  )
}

export default App
