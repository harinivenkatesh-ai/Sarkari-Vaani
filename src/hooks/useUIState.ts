import { useState } from "react";

export function useUIState() {
  const [darkMode, setDarkMode] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return {
    darkMode, setDarkMode,
    fabOpen, setFabOpen,
    profileOpen, setProfileOpen,
    searchFocused, setSearchFocused,
    notifOpen, setNotifOpen,
  };
}
