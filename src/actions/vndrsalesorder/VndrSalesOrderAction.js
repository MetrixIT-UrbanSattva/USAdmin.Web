/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const GetVndrSalesOrderList = (body, callback) => ({
  type: 'GET_VNDR_SALES_ORDER_LIST', body, callback
});

export const GetVndrSalesOrderView = (id, callback) => ({
  type: 'VNDR_SALES_ORDER_VIEW', id, callback
});

export const GetVndrSalesOrderItemsView = (sGCode, callback) => ({
  type: 'VNDR_SALES_ORDER_ITEMS_VIEW', sGCode, callback
});

export const vndrSalesOrderStatusUpdate = (body, callback) => ({
  type: 'VNDR_SALES_ORDER_CONFIRM_UPDATE', body, callback
});

export const vndrSalesOrderStatusPackUpdate = (body, callback) => ({

  type: 'VNDR_SALES_ORDER_STATUS_UPDATE', body, callback
});

export const vndrSalesOrderEdit = (body, callback) => ({
  type: 'VNDR_SALES_ORDER_EDIT', body, callback
});