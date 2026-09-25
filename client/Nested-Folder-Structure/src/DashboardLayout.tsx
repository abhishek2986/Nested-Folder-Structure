"use client";
import { Sidebar as SidebarIcon } from "@primeicons/react";
import { useIsMobile } from "@primereact/hooks";
import { Button } from "@primereact/ui/button";
import { Sidebar } from "@primereact/ui/sidebar";
import DragDropSingleDemo from "./folderstructure";
import "./App.css";
import {
  ToggleButton,
  type ToggleButtonRootChangeEvent,
} from "@primereact/ui/togglebutton";
import { useEffect, useState } from "react";
import ModalDemo from "./Newfolderbutton";
export default function ResponsiveDemo() {
  const isMobile = useIsMobile(1024);
  const [theme, settheme] = useState(false);
  const [reload, setReload] = useState(false);
  const handleReload = () => {
    setReload(!reload);
  };
  useEffect(() => {
    document.documentElement.classList.toggle("my-app-dark", theme);
  }, [theme]);
  return (
    <div className={theme ? "LightMode" : "DarkMode"}>
      <div className="border border-surface-200 dark:border-surface-700 rounded-lg overflow-hidden">
        <Sidebar.Layout className="min-h-192! relative!">
          {isMobile && <Sidebar.Backdrop className="absolute!" />}
          <Sidebar.Root
            id="mobile-nav"
            collapsible={isMobile ? "offcanvas" : "offcanvas"}
            overlay={isMobile}
            defaultOpen={!isMobile}
            width="17rem"
          >
            <Sidebar.Spacer />
            <Sidebar.Aside>
              <Sidebar.Panel>
                <Sidebar.Header>
                  <Sidebar.Menu>
                    <Sidebar.MenuItem>
                      <Sidebar.MenuButton className="p-1!">
                        <img
                          src="saas_innova_pvt_ltd_logo.jpg"
                          height="28px"
                          alt="Logo"
                        />
                        <span className="font-semibold text-sm">
                          Saas Innova Folder Manager
                        </span>
                      </Sidebar.MenuButton>
                    </Sidebar.MenuItem>
                  </Sidebar.Menu>
                </Sidebar.Header>
                <Sidebar.Content>
                  <Sidebar.Group>
                    <Sidebar.GroupLabel>FOLDERS</Sidebar.GroupLabel>
                    <Sidebar.GroupContent>
                      <Sidebar.Menu>
                        <DragDropSingleDemo reload={reload} />
                      </Sidebar.Menu>
                    </Sidebar.GroupContent>
                  </Sidebar.Group>
                </Sidebar.Content>

                <Sidebar.Footer>
                  <Sidebar.Menu>
                    <Sidebar.MenuItem>
                      <ModalDemo handleReload={handleReload} />
                    </Sidebar.MenuItem>
                  </Sidebar.Menu>
                </Sidebar.Footer>
              </Sidebar.Panel>
            </Sidebar.Aside>
          </Sidebar.Root>

          <Sidebar.Main>
            <span className="navbar">
              <header className="flex h-12 items-center gap-2 border-b border-surface-200 dark:border-surface-700 px-4">
                <Sidebar.Trigger
                  as={Button}
                  severity="primary"
                  variant="text"
                  size="large"
                  iconOnly
                >
                  <SidebarIcon />
                </Sidebar.Trigger>
                <span className="text-sm font-medium dt">Dashboard</span>
                <span className="ml-auto text-xs text-muted-color rounded-md bg-surface-100 dark:bg-surface-800 px-2 py-1 dt">
                  {isMobile ? "Mobile" : "Desktop"}
                </span>
                <span className="togglebutton">
                  <ToggleButton.Root
                    pressed={theme}
                    onPressedChange={(e: ToggleButtonRootChangeEvent) =>
                      settheme(e.pressed)
                    }
                    className="min-w-32"
                  >
                    <ToggleButton.Indicator>
                      {theme ? "Light Mode" : "Dark Mode"}
                    </ToggleButton.Indicator>
                  </ToggleButton.Root>
                </span>
              </header>
            </span>
            <div className="flex-1 p-4 flex flex-col gap-4">
              <div className="rounded-lg bg-surface-100 dark:bg-surface-800 h-48"></div>
              <div className="rounded-lg bg-surface-100 dark:bg-surface-800 flex-1"></div>
            </div>
          </Sidebar.Main>
        </Sidebar.Layout>
      </div>
    </div>
  );
}
