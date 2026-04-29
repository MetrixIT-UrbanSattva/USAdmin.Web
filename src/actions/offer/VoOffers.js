/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
export const getOfferList = (body, callback) => ({ type: 'GET_OFFER_LIST', body, callback });
export const postOfferCreate = (body, callback) => ({ type: 'POST_OFFER_CREATE', body, callback });
export const postOfferView = (body, callback) => ({ type: 'POST_OFFER_VIEW', body, callback });
export const putOfferEdit = (body, callback) => ({ type: 'PUT_OFFER_EDIT', body, callback });
export const putOfferStatusUpdate = (body, callback) => ({ type: 'PUT_OFFER_STATUS_UPDATE', body, callback });
export const putOfferDelete = (body, callback) => ({ type: 'PUT_OFFER_DELETE', body, callback });
