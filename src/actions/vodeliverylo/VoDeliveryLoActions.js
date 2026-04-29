/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostVoDeliveryLoCreate = (body, callback) => ({type: 'POST_VO_DELIVERY_LO_CREATE', body, callback});
export const PostVoDeliveryLoList = (body, callback) => ({type: 'POST_VO_DELIVERY_LO_LIST', body, callback});
export const PostVoDeliveryLoView = (body, callback) => ({type: 'POST_VO_DELIVERY_LO_VIEW', body, callback});
export const PutVoDeliveryLoDelete = (body, callback) => ({type: 'PUT_VO_DELIVERY_LO_DELETE', body, callback});
export const PutVoDeliveryLoStatus = (body, callback) => ({type: 'PUT_VO_DELIVERY_LO_STATUS', body, callback});
export const PutVoDeliveryLoEdit = (body, callback) => ({type: 'PUT_VO_DELIVERY_LO_EDIT', body, callback});