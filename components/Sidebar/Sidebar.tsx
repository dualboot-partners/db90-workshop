"use client";

import { Avatar, Link, Text } from "@/components/shared";
import appRoutes from "@/routes/appRoutes";
import {
  HomeIcon,
  ShoppingCartIcon,
  TableCellsIcon
} from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

const Sidebar = (): React.ReactElement => {
  const { t } = useTranslation();
  const pathname = usePathname() ?? "";

  const navItems = [
    { icon: HomeIcon, label: t("navShop"), href: appRoutes.rootPath() },
    {
      icon: ShoppingCartIcon,
      label: t("navCheckout"),
      href: appRoutes.checkoutPath()
    },
    {
      icon: TableCellsIcon,
      label: t("navAdminOrders"),
      href: appRoutes.adminOrdersPath()
    }
  ];

  const isActive = (href: string): boolean => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href);
  };

  return (
    <aside className="loop-sidebar dark:border-gray-800 dark:bg-gray-900">
      <div className="p-6">
        <nav className="space-y-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={`${item.href}-${index}`}
                href={item.href}
                className={`loop-nav-item ${isActive(item.href) ? "active" : ""}`}
              >
                <Icon className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <Text variant="secondary">{item.label}</Text>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 p-6 dark:border-gray-800">
        <div className="flex items-center space-x-3">
          <Avatar initials="SC" />
          <div className="min-w-0 flex-1">
            <Text as="p" size="sm" weight="medium" truncate>
              {t("seedCreator")}
            </Text>
            <Text as="p" size="xs" variant="mutedLight" truncate>
              {t("creatorEmail")}
            </Text>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
