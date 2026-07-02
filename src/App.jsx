import { Navigate, Route, Routes } from "react-router-dom";
import AddStory from "./pages/AddStory";
import EditStory from "./pages/EditStory";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import Navbar from "./components/Navbar";
import StoryDetails from "./pages/StoryDetails";
import StoryList from "./pages/StoryList";
import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-6xl px-5 py-6">
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <StoryList />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route
              path="/stories/new"
              element={
                <ProtectedRoute>
                  <AddStory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/stories/:id"
              element={
                <ProtectedRoute>
                  <StoryDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/stories/:id/edit"
              element={
                <ProtectedRoute>
                  <EditStory />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;