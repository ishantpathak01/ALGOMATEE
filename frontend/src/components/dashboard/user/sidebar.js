import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Route as RouteIcon,
  MessageCircleQuestion,
  School,
  MessagesSquare,
} from "lucide-react";
import { useAppContext } from "../../../context/userContext";
import { logout } from "../../../APIs/user";
import toast from "react-hot-toast";
import DashboardShell from "../shell/DashboardShell";

const navItems = [
  { id: "", label: "Overview", icon: LayoutDashboard, section: "Workspace" },
  { id: "profile", label: "Profile", icon: UserRound, section: "Workspace" },
  { id: "blueprints", label: "Mastery Paths", icon: RouteIcon, section: "Learning" },
  { id: "classroom", label: "Classrooms", icon: School, section: "Learning" },
  { id: "doubts", label: "My Doubts", icon: MessageCircleQuestion, section: "Mentorship" },
  { id: "chats", label: "Chats", icon: MessagesSquare, section: "Mentorship" },
];

function SidebarLayout() {
  const navigate = useNavigate();
  const { setUser, user } = useAppContext();

  const handleLogOut = async () => {
    const res = await logout();
    if (res.status === 200) {
      toast.success(res.message);
      setUser(null);
      navigate("/auth/mentor");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <DashboardShell
      roleLabel="Student"
      basePath="/dashboard/user"
      items={navItems}
      user={user}
      onLogout={handleLogOut}
    >
      <Outlet />
    </DashboardShell>
  );
}

export default SidebarLayout;
