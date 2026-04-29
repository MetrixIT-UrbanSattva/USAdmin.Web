/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const getVocUsersList = (body, callback) => ({ type: 'GET_VOC_USERS_LIST', body, callback });
export const postVocUserCreate = (body, callback) => ({ type: 'POST_VOC_USER_CREATE', body, callback });
export const postVocUserView = (body, callback) => ({ type: 'POST_VOC_USER_VIEW', body, callback });
export const postVocUserEdit = (body, callback) => ({ type: 'POST_VOC_USER_EDIT', body, callback });
export const putVocUserStatusUpdate = (body, callback) => ({ type: 'PUT_VOC_USER_STATUS_UPDATE', body, callback });

export const postCustAddressCreate = (body, callback) => ({ type: 'POST_CUST_ADDRESS_CREATE', body, callback });
export const getVocAddressList = (usrId, callback) =>({ type: 'GET_VOC_ADDRESS_LIST', usrId, callback });
export const putVocAddressDelete = (id, callback) =>({ type: 'PUT_VOC_ADDRESS_DELETE', id, callback });
export const putVocAddressUpdate = (body, callback) =>({ type: 'PUT_VOC_ADDRESS_UPDATE', body, callback });
export const postVocAddressView = (id, callback) =>({ type: 'POST_VOC_ADDRESS_VIEW', id, callback });
export const putVocAddressDefault = (id, callback) =>({ type: 'PUT_VOC_ADDRESS_DEFAULT', id, callback });
export const postCustWishlist = (body, callback) =>({ type: 'POST_CUST_WISH_LIST', body, callback });
export const postCustWishlistRemove = (body, callback) =>({ type: 'POST_CUST_WISH_LIST_REMOVE', body, callback });

