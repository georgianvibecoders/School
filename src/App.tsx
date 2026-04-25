import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import News from './pages/News';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import StudentProfiles from './pages/StudentProfiles';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/about" element={
          <Layout>
            <About />
          </Layout>
        } />
        <Route path="/students" element={
          <Layout>
            <StudentProfiles />
          </Layout>
        } />
        <Route path="/courses" element={
          <Layout>
            <Courses />
          </Layout>
        } />
        <Route path="/news" element={
          <Layout>
            <News />
          </Layout>
        } />
        <Route path="/contact" element={
          <Layout>
            <Contact />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}
