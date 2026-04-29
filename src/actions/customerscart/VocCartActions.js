/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostCustomerCartList = (body, callback) => ({ type: 'POST_CUSTOMER_CART_LIST', body, callback });
export const PostCustomerCartItemView = (body, callback) => ({ type: 'POST_CUSTOMER_CART_ITEM_VIEW', body, callback });
export const PostCustomerCartItemUpdateQty = (body, callback) => ({ type: 'POST_CUSTOMER_CART_ITEM_UPDATE_QTY', body, callback });
export const PostCustomerCartItemDelete = (body, callback) => ({ type: 'POST_CUSTOMER_CART_ITEM_DELETE', body, callback });
