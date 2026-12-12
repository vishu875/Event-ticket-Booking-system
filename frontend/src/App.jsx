import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { LazyComponent, PulseLoadingSpinner, SkeletonLoader } from './components/LazyLoading';
import UserProvider from './context/UserContext';

// Lazy load route components
const LazyLogin = () => (
  <LazyComponent
    importFunc={() => import('./pages/Auth/Login')}
    fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <SkeletonLoader lines={4} showAvatar={false} className="mb-6" />
          <PulseLoadingSpinner text="Loading Login..." color="green" />
        </div>
      </div>
    }
    delay={100}
  />
);

const LazySignUp = () => (
  <LazyComponent
    importFunc={() => import('./pages/Auth/SignUp')}
    fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <SkeletonLoader lines={5} showAvatar={false} className="mb-6" />
          <PulseLoadingSpinner text="Loading Sign Up..." color="green" />
        </div>
      </div>
    }
    delay={100}
  />
);

const LazyEvents = () => (
  <LazyComponent
    importFunc={() => import('./pages/Main/Events')}
    fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <SkeletonLoader lines={3} showAvatar={true} />
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <PulseLoadingSpinner text="Loading Events..." color="green" />
          </div>
        </div>
      </div>
    }
    delay={150}
  />
);

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800">
          <Routes>
            <Route path="/" element={<LazyLogin />} />
            <Route path="/login" element={<LazyLogin />} />
            <Route path="/signup" element={<LazySignUp />} />
            <Route path="/home" element={<LazyEvents />} />
            <Route path="*" element={<Navigate to="/home" />} />
          </Routes>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;