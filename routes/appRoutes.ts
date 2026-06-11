/* eslint-disable import/no-anonymous-default-export */

import { memoize } from "@/utils/memoize";

export default {
  rootPath: () => "/",
  checkoutPath: () => "/checkout",
  orderConfirmationPath: memoize(
    (orderId: string) => `/order-confirmation/${orderId}`
  ),
  orderDetailPath: memoize((orderId: string) => `/orders/${orderId}`),
  adminOrdersPath: () => "/admin/orders",
  examplePath: () => "/example",
  exampleDynamicRouteWithParam: memoize((param: string) => `/route/${param}/`)
};
