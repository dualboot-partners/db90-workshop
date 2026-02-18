"use client";

import CartBadge from "@/components/CartBadge/CartBadge";
import CartDrawer from "@/components/CartDrawer/CartDrawer";
import LanguageChanger from "@/components/LanguageChanger/LanguageChanger";
import { Avatar, IconButton, Link } from "@/components/shared";
import appRoutes from "@/routes/appRoutes";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const Header = (): React.ReactElement => {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const isDarkMode = theme === "dark";

  return (
    <>
      <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between px-6 py-4">
          <Link
            href={appRoutes.rootPath()}
            className="flex items-center space-x-3"
          >
            <div className="relative h-8 w-auto">
              <Image
                src="/assets/images/logo.png"
                alt={t("logoAlt")}
                width={197}
                height={56}
                className="h-full w-auto object-contain"
                priority
              />
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <CartBadge onOpenCart={openCart} />
            <LanguageChanger />

            {/* Theme Toggle Button */}
            <IconButton
              icon={
                !mounted ? (
                  <MoonIcon className="h-5 w-5" />
                ) : isDarkMode ? (
                  <SunIcon className="h-5 w-5" />
                ) : (
                  <MoonIcon className="h-5 w-5" />
                )
              }
              onClick={() => setTheme(isDarkMode ? "light" : "dark")}
              aria-label={
                mounted
                  ? isDarkMode
                    ? t("switchToLightMode")
                    : t("switchToDarkMode")
                  : t("toggleTheme")
              }
              title={
                mounted
                  ? isDarkMode
                    ? t("switchToLightMode")
                    : t("switchToDarkMode")
                  : t("toggleTheme")
              }
            />

            {/* User Avatar/Profile area (placeholder) */}
            <div className="flex items-center space-x-2">
              <Avatar initials="SC" />
            </div>
          </div>
        </div>
      </header>
      <CartDrawer isOpen={cartOpen} onClose={closeCart} />
    </>
  );
};

export default Header;
