import { Routes, Route, HashRouter } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import HolidayList from "./components/HolidayList";
import AddHoliday from "./components/AddHoliday";
import ServiceDowntime from "./components/ServiceDowntime";
import BranchHours from "./components/BranchHours";
import NotificationCentre from "./components/NotificationCentre";
import AuditHistory from "./components/AuditHistory";
import AdminPanel from "./components/AdminPanel";
import ExportModule from "./components/ExportModule";
import "./pages/styles.css";

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* V1 — Foundation */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* V2 — Calendar & Holidays */}
        <Route path="/holidays" element={<HolidayList />} />
        <Route path="/add-holiday" element={<AddHoliday />} />

        {/* V3 — Operations */}
        <Route path="/downtime" element={<ServiceDowntime />} />
        <Route path="/branch-hours" element={<BranchHours />} />
        <Route path="/notifications" element={<NotificationCentre />} />
        <Route path="/history" element={<AuditHistory />} />
        <Route path="/admin" element={<AdminPanel />} />

        {/* V4 — Export */}
        <Route path="/export" element={<ExportModule />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
