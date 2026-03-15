import { FC, useState } from "react";
import { Outlet } from "react-router-dom";

import { AppHeader, AppMenu } from "@components";
import styles from "./layout.module.css";

export const Layout: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <AppHeader onMenuToggle={() => setMenuOpen(!menuOpen)} />

      <main className={styles.containerMain}>
        <div className={styles.menu}>
          <AppMenu isOpen={menuOpen} />
        </div>

        <Outlet />
      </main>
    </>
  );
};