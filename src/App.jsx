import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/Auth.jsx';
import Layout from './components/Layout.jsx';
import { Spinner, ErrorBox } from './components/ui.jsx';
import Landing from './pages/Landing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Levels from './pages/Levels.jsx';
import Level from './pages/Level.jsx';
import Topic from './pages/Topic.jsx';
import Practice from './pages/Practice.jsx';
import EntryTest from './pages/EntryTest.jsx';
import Vocabulary from './pages/Vocabulary.jsx';
import Ielts from './pages/Ielts.jsx';
import IeltsTask from './pages/IeltsTask.jsx';
import Snow from './components/Snow.jsx';
import Garland from './components/Garland.jsx';
import Plan from './pages/Plan.jsx';
import Path from './pages/Path.jsx';
import Review from './pages/Review.jsx';
import More from './pages/More.jsx';
import Blitz from './pages/Blitz.jsx';
import Friends from './pages/Friends.jsx';
import Shop from './pages/Shop.jsx';
import Settings from './pages/Settings.jsx';
import Admin from './pages/Admin.jsx';

function Protected({ children }) {
  const { loading, user, error, signOut, refresh } = useAuth();
  if (loading) return <div className="container"><Spinner /></div>;
  if (!user) return <Navigate to="/" replace />;
  if (error) return (
    <div className="container page">
      <ErrorBox error={error} onRetry={refresh} />
      <button className="btn btn-ghost mt" onClick={signOut}>Выйти</button>
    </div>
  );
  return children;
}

export default function App() {
  return (
    <>
    <Garland />
    <Snow />
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<Protected><Layout /></Protected>}>
        <Route path="/path" element={<Path />} />
        <Route path="/review" element={<Review />} />
        <Route path="/more" element={<More />} />
        <Route path="/blitz" element={<Blitz />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/levels" element={<Levels />} />
        <Route path="/levels/:slug" element={<Level />} />
        <Route path="/topic/:id" element={<Topic />} />
        <Route path="/practice/:id" element={<Practice />} />
        <Route path="/entry/:levelId" element={<EntryTest />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/vocabulary" element={<Vocabulary />} />
        <Route path="/ielts" element={<Ielts />} />
        <Route path="/ielts/task/:id" element={<IeltsTask />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}
