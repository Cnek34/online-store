import { FC, useState } from "react";
import { Outlet } from "react-router-dom";

import { AppHeader, AppMenu } from "@components";
import styles from "./layout.module.css";

export const Layout: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <AppHeader onMenuToggle={() => setMenuOpen(!menuOpen)} />

      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMenuOpen(false)}
        />
      )}
      
      <main className={styles.containerMain}>
        <AppMenu isOpen={menuOpen} onMenuClose={() => setMenuOpen(false)} />
        <Outlet />
      </main>
    </>
  );
};