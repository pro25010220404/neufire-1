import { Navigate, Route, Routes } from "react-router-dom";
import NavShell from "./components/layout/NavShell";
import MapPage from "./pages/Map";
import MapBookPage from "./pages/MapBook";
import LearningDungeonPage from "./pages/LearningDungeon";
import BuddyPage from "./pages/Buddy";
import LearningProfilePage from "./pages/LearningProfile";
import MessageCenterPage from "./pages/MessageCenter";
import AssistantPage from "./pages/Assistant";
import ProfileCenterPage from "./pages/ProfileCenter";
import TaskDetailPage from "./pages/TaskDetail";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/map" replace />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/map-book" element={<MapBookPage />} />
        <Route path="/dungeon" element={<LearningDungeonPage />} />
        <Route path="/buddy" element={<BuddyPage />} />
        <Route path="/learning-profile" element={<LearningProfilePage />} />
        <Route path="/messages" element={<MessageCenterPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/account" element={<ProfileCenterPage />} />
        <Route path="/task" element={<TaskDetailPage />} />
        <Route path="*" element={<Navigate to="/map" replace />} />
      </Routes>
      <NavShell />
    </>
  );
}
