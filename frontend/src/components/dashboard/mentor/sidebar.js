import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Briefcase,
  GraduationCap,
  School,
  Users,
  MessagesSquare,
  FileQuestion,
  Trophy,
  Settings2,
} from "lucide-react";
import { useAppContext } from "../../../context/userContext";
import { logout } from "../../../APIs/mentor";
import toast from "react-hot-toast";
import DashboardShell from "../shell/DashboardShell";

function Sidebar() {
  const navigate = useNavigate();
  const { user, setUser } = useAppContext();

  const pendingDoubts = user?.Doubts?.length || 0;

  const navItems = [
    { id: "", label: "Overview", icon: LayoutDashboard, section: "Workspace" },
    { id: "profile", label: "Profile", icon: UserRound, section: "Workspace" },
    { id: "mentorship", label: "Mentorship", icon: Users, section: "Mentorship", badge: pendingDoubts || null },
    { id: "chats", label: "Chats", icon: MessagesSquare, section: "Mentorship" },
    { id: "classroom", label: "Classroom", icon: School, section: "Teaching" },
    { id: "courses", label: "Courses", icon: GraduationCap, section: "Teaching" },
    { id: "questions", label: "Questions", icon: FileQuestion, section: "Teaching" },
    { id: "contests", label: "Contests", icon: Trophy, section: "Teaching" },
    { id: "jobs", label: "Jobs", icon: Briefcase, section: "Operations" },
    { id: "management", label: "Management", icon: Settings2, section: "Operations" },
  ];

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
    <DashboardShell
      roleLabel="Mentor"
      basePath="/dashboard/mentor"
      items={navItems}
      user={user}
      onLogout={handleLogOut}
    >
      <Outlet />
    </DashboardShell>
  );
}

export default Sidebar;
