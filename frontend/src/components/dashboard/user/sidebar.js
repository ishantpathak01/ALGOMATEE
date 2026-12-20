import React from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  CircleHelp,
  GraduationCap,
  MessageSquare,
  Route as PathIcon,
  User,
} from "lucide-react";
import { useAppContext } from "../../../context/userContext";
import { logout } from "../../../APIs/user";
import DashShell from "../DashShell";

const NAV_ITEMS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "blueprints", label: "Mastery paths", icon: PathIcon },
  { id: "doubts", label: "My doubts", icon: CircleHelp },
  { id: "classroom", label: "Classrooms", icon: GraduationCap },
  { id: "chats", label: "Chats", icon: MessageSquare },
];

function SidebarLayout() {
  const navigate = useNavigate();
  const { setUser } = useAppContext();

  const handleLogOut = async () => {
    const res = await logout();
    if (res.status === 200) {
      toast.success(res.message);
      setUser(null);
      navigate("/auth/user");
    } else {
      toast.error(res.message);
    }
  };

  return (
    <DashShell navItems={NAV_ITEMS} roleLabel="Student" onLogout={handleLogOut} />
  );
}

export default SidebarLayout;
