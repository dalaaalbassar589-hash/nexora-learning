
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/layout/Navbar'
import Hero from './components/common/Hero'
import FeaturedCourses from './components/courses/FeaturedCourses'
import LearningUniverse from './components/courses/LearningUniverse'
import WhyChooseNexora from './components/common/WhyChooseNexora'
import UniverseTransition from './components/common/UniverseTransition'
import StudentSuccess from './components/common/StudentSuccess'
import FinalCTA from './components/common/FinalCTA'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/common/ScrollToTop'
import PlatformStats from './components/common/PlatformStats'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import About from './pages/About'
import Profile from './pages/Profile'

function Home() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <LearningUniverse />
      <UniverseTransition />
      <WhyChooseNexora />
      <PlatformStats />
      <StudentSuccess />
      <FinalCTA />
    </>
  )
}

function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center text-[#102A56]">
      <span className="text-7xl font-black text-[#0043FE]">404</span>
      <h1 className="mt-5 text-2xl font-black">
        الصفحة غير موجودة
      </h1>
      <p className="mt-3 text-sm text-[#8291A8]">
        يبدو أن الصفحة التي تبحث عنها غير متاحة.
      </p>
    </main>
  )
}

function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F6FA]">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
