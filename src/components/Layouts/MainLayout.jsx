
import React, { useContext, useState } from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Icon from "../Elements/Icon";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../../context/themeContext";
import { AuthContext } from "../../context/authContext";
import { logoutService } from "../../services/authService";
import { loginService } from "../../services/authService";

function MainLayout(props) {
  const { children } = props;

  const themes = [
    { name: "theme-green", bgcolor: "bg-[#299D91]", color: "#299D91" },
    { name: "theme-blue", bgcolor: "bg-[#1E90FF]", color: "#1E90FF" },
    { name: "theme-purple", bgcolor: "bg-[#6A5ACD]", color: "#6A5ACD" },
    { name: "theme-pink", bgcolor: "bg-[#DB7093]", color: "#DB7093" },
    { name: "theme-brown", bgcolor: "bg-[#8B4513]", color: "#8B4513" },
  ];

  const { theme, setTheme } = useContext(ThemeContext);

  const menu = [
    { id: 1, name: "Overview", link: "/", icon: null },
    { id: 2, name: "Balances", link: "/balances", icon: null },
    { id: 3, name: "Transactions", link: "/transactions", icon: null },
    { id: 4, name: "Bills", link: "/bills", icon: null },
    { id: 5, name: "Expenses", link: "/expenses", icon: null },
    { id: 6, name: "Goals", link: "/goals", icon: null },
    { id: 7, name: "Settings", link: "/settings", icon: null },
  ];

  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logoutService();
      logout(); 
    } catch (err) {
      console.error(err);
      if (err.status === 401) {
        logout();
      }
    }
  };

  return (
    <div className={`flex min-h-screen ${theme.name}`}>

      {/* Sidebar */}
      <aside className="bg-defaultBlack w-40 min-w-40 shrink-0 text-special-bg2 flex flex-col justify-between px-3 py-12">

        <div>
          {/* Logo */}
          <div className="mb-10">
            <Logo variant="secondary" />
          </div>

          {/* Menu */}
          <nav>
            {menu.map((item) => (
              <NavLink
                key={item.id}
                to={item.link}
                className={({ isActive }) =>
                  `flex items-center px-3 py-3 rounded-md whitespace-nowrap hover:text-white hover:font-bold ${
                    isActive
                      ? "bg-primary text-white font-bold"
                      : "hover:bg-special-bg3"
                  }`
                }
              >
                <div className="shrink-0">
                  {item.icon}
                </div>

                <div className="ms-3">
                  {item.name}
                </div>
              </NavLink>
            ))}
          </nav>
        </div>
					<div>
            Themes
            <div className="flex flex-col sm:flex-row gap-2 items-center">
              {themes.map((t) => (
                <div
                  key={t.name}
                  className={`${t.bgcolor} w-6 h-6 rounded-md cursor-pointer mb-2`}
                  onClick={() => setTheme(t)}
                ></div>
              ))}
            </div>
          </div>    
        <div>
          <div onClick={handleLogout} className="cursor-pointer">
            <div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
              <div className="nx-auto sm:mx-0 text-primary">
                <Icon.Logout />
              </div>
              <div className="ms-3 hidden sm:block">Logout</div>
            </div>
          </div>
        </div>
        <div className="border my-8 border-b-special-bg"></div>
        <div className="flex justify-between items-center text-xs text-white">
        <div className="shrink-0">
            <div>Avatar</div>
        </div>
        <div className="leading-tight">
            <div>{user.name}</div>
            <div>View Profile</div>
        </div>
        <div className="shrink-0">
            <MoreVertIcon fontSize="small" />
        </div>
        </div>
      </aside>
      <div className="bg-special-mainBg flex-1 min-w-0 flex flex-col">

        {/* Header */}
        <header className="border-b border-gray-05 px-6 py-7 flex justify-between items-center">

          <div className="flex items-center">
            <div className="font-bold text-2xl me-6">
              {user.name}
            </div>

            <div className="text-gray-03 flex items-center">
              <Icon.ChevronRight size={20} />
              <span>May 19, 2023</span>
            </div>
          </div>

          <div className="flex items-center">
            <div className="me-10">
              <NotificationsIcon className="text-primary scale-110" />
            </div>

            <Input
              backgroundColor="bg-white"
              border="border-white"
            />
          </div>

        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0 px-6 py-4">
          {children}
        </main>

      </div>
    </div>
  );
}

export default MainLayout;
