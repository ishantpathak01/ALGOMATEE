import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  BookOpen,
  Code2,
  GraduationCap,
  MessageSquare,
  Settings,
  Trophy,
  User,
  Users,
} from "lucide-react";
import { useAppContext } from "../../../context/userContext";
import { logout } from "../../../APIs/mentor";
import DashShell from "../DashShell";

// The "jobs" page still exists at /dashboard/mentor/jobs. To show it in the
// sidebar again, add: { id: "jobs", label: "Jobs", icon: Briefcase } (import Briefcase from lucide-react).
const NAV_ITEMS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "classroom", label: "Classroom", icon: GraduationCap },
  { id: "mentorship", label: "Mentorship", icon: Users },
  { id: "chats", label: "Chats", icon: MessageSquare },
  { id: "questions", label: "Questions", icon: Code2 },
  { id: "contests", label: "Contests", icon: Trophy },
  { id: "management", label: "Management", icon: Settings },
];

function Sidebar() {
  const navigate = useNavigate();
  const { setUser } = useAppContext();

  const handleLogOut = async () => {
    const res = await logout();
    if (res.status == 200) {
      toast.success(res.message);
      setUser(null);
      navigate("/auth/mentor");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <DashShell navItems={NAV_ITEMS} roleLabel="Mentor" onLogout={handleLogOut} />
  );
}

export default Sidebar;
