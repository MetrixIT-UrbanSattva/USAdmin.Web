/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const GetVoMonthBasketsList = (body, callback) => ({ type: 'GET_VO_MONTH_BASKETS_LIST', body, callback });
export const GetVoMonthBasketView = (body, callback) => ({ type: 'GET_VO_MONTH_BASKETS_VIEW', body, callback });
export const GetVoMonthBasketUpdate = (body, callback) => ({ type: 'GET_VO_MONTH_BASKETS_UPDATE', body, callback });
export const GetVoMonthBasketDelete = (body, callback) => ({ type: 'GET_VO_MONTH_BASKETS_DELETE', body, callback });
export const GetVoMonthBasketDefault = (body, callback) => ({ type: 'GET_VO_MONTH_BASKETS_DEFAULT', body, callback });
export const PostVoMonthBasketCreate = (body, callback) => ({ type: 'POST_VO_MONTH_BASKET_CREATE', body, callback });
