import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Páginas
import Home from "./pages/Home";
import About from "./pages/About";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import PurchaseSuccess from "./pages/PurchaseSuccess"; // Importación nueva
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CreateCourse from "./pages/CreateCourse";
import EditCourse from "./pages/EditCourse";
import CreateLesson from "./pages/CreateLesson";
import CourseLessons from "./pages/CourseLessons";
import EditLesson from "./pages/EditLesson";
import CourseCatalog from "./pages/CourseCatalog";
import CoursePage from "./pages/CoursePage";

// Componentes de protección
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Rutas Públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/purchase-success" element={<PurchaseSuccess />} /> {/* Ruta nueva */}
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/courses" element={<CourseCatalog />} />
            
            {/* Rutas de Cursos */}
            <Route path="/courses/:courseId" element={<CoursePage />} />

            {/* Panel de Usuario (Estudiante) */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            {/* Panel de Instructor (Administración) */}
            <Route path="/admin" element={
              <ProtectedRoute requireInstructor={true}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/create-course" element={
              <ProtectedRoute requireInstructor={true}>
                <CreateCourse />
              </ProtectedRoute>
            } />

            {/* Edición de Curso */}
            <Route path="/admin/courses/:id/edit" element={
              <ProtectedRoute requireInstructor={true}>
                <EditCourse />
              </ProtectedRoute>
            } />

            {/* Gestión de lecciones */}
            <Route path="/admin/courses/:courseId/lessons" element={
              <ProtectedRoute requireInstructor={true}>
                <CourseLessons />
              </ProtectedRoute>
            } />
            
            <Route path="/admin/courses/:courseId/lessons/new" element={
              <ProtectedRoute requireInstructor={true}>
                <CreateLesson />
              </ProtectedRoute>
            } />
            
            <Route path="/admin/courses/:courseId/lessons/:lessonId/edit" element={
              <ProtectedRoute requireInstructor={true}>
                <EditLesson />
              </ProtectedRoute>
            } />

            {/* Redirección por defecto */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}