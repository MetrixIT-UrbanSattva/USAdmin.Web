/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const getVocSupportList = (body, callback) => ({ type: 'GET_VOC_SUPPORT_LIST', body, callback });
export const putVocSupportStatusUpdate = (body, callback) => ({ type: 'PUT_VOC_SUPPORT_STATUS_UPDATE', body, callback });
export const getVocSupportCreate = (body, callback) => ({ type: 'GET_VOC_SUPPORT_CREATE', body, callback });
