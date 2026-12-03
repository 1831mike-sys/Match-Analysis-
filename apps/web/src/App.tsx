import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import Competitions from '@/pages/Competitions';
import Teams from '@/pages/Teams';
import TeamProfile from '@/pages/TeamProfile';
import LiveVideo from '@/pages/LiveVideo';
import MatchAnalysis from '@/pages/MatchAnalysis';
import RobotTracking from '@/pages/RobotTracking';
import StrategyRecognition from '@/pages/StrategyRecognition';
import AllianceCompatibility from '@/pages/AllianceCompatibility';
import DatabasePage from '@/pages/DatabasePage';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/teams/:teamId" element={<TeamProfile />} />
        <Route path="/live-video" element={<LiveVideo />} />
        <Route path="/match-analysis" element={<MatchAnalysis />} />
        <Route path="/robot-tracking" element={<RobotTracking />} />
        <Route path="/strategy-recognition" element={<StrategyRecognition />} />
        <Route path="/alliance-compatibility" element={<AllianceCompatibility />} />
        <Route path="/database" element={<DatabasePage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
