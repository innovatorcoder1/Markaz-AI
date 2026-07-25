import React from 'react';
import { useNavigate } from 'react-router-dom';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import ChatArenaPage from './pages/ChatArenaPage';
import ImageGenerationPage from './pages/ImageGenerationPage';
import VideoGenerationPage from './pages/VideoGenerationPage';
import AnalyzeDocumentsPage from './pages/AnalyzeDocumentsPage';
import GenerateDocumentsPage from './pages/GenerateDocumentsPage';
import CareerDevelopmentPage from './pages/CareerDevelopmentPage';
import PsychologicalCounsellingPage from './pages/PsychologicalCounsellingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CanvaPage from './pages/CanvaPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import LandingPage from './pages/LandingPage';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ChatProvider } from './context/ChatContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import SummerSaleModal from './components/SummerSaleModal';
import './App.css';

import CustomAgentPage from './pages/CustomAgentPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import AffiliatePage from './pages/AffiliatePage';
import TermsPage from './pages/TermsPage';
import PaymentPage from './pages/PaymentPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import CommunityPage from './pages/CommunityPage';
import ApiReferencePage from './pages/ApiReferencePage';
import DocumentationPage from './pages/DocumentationPage';
import PsychologicalSessionPage from './pages/PsychologicalSessionPage';



function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ChatProvider>
          <Router>
            <ScrollToTop />
            <SummerSaleModal />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/affiliate" element={<AffiliatePage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:id" element={<BlogPostPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/api-reference" element={<ApiReferencePage />} />
              <Route path="/docs" element={<DocumentationPage />} />

              {/* Protected Routes */}
              <Route
                path="/chat"
                element={
                  <ProtectedRoute>
                    <ChatPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/chat-arena"
                element={
                  <ProtectedRoute>
                    <ChatArenaPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/image-generation"
                element={
                  <ProtectedRoute>
                    <ImageGenerationPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/video-generation"
                element={
                  <ProtectedRoute>
                    <VideoGenerationPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/analyze-documents"
                element={
                  <ProtectedRoute>
                    <AnalyzeDocumentsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/generate-documents"
                element={
                  <ProtectedRoute>
                    <GenerateDocumentsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/career-development"
                element={
                  <ProtectedRoute>
                    <CareerDevelopmentPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/psychological-counselling"
                element={
                  <ProtectedRoute>
                    <PsychologicalCounsellingPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/psychological-session/:type"
                element={
                  <ProtectedRoute>
                    <PsychologicalSessionPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/custom-agent"
                element={
                  <ProtectedRoute>
                    <CustomAgentPage />
                  </ProtectedRoute>
                }
              />

              <Route path="/canva" element={<CanvaPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/pricing" element={<PricingPage />} />
            </Routes>
          </Router>
        </ChatProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
