/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostVndrOrgItemsList = (body, callback) => ({ type: 'POST_VNDR_ORGS_ITEM_LIST', body, callback });

export const PostVndrOrgItemUnitsList = (body, callback) => ({ type: 'POST_VNDR_ORGS_ITEM_UNITS_LIST', body, callback });

export const PostVndrItemView = (id, callback) => ({ type: 'POST_VNDR_ORGS_ITEM_VIEW', id, callback });

export const PutVndrItemUnitUpdate = (body, callback) => ({ type: 'PUT_VNDR_ORGS_ITEM_UNIT_UPDATE', body, callback });

export const PutVndrItemUnitDelete = (id, callback) => ({ type: 'PUT_VNDR_ORGS_ITEM_UNIT_DELETE', id, callback });

export const PutVndrItemStatusUpdate = (body, callback) => ({ type: 'PUT_VNDR_ORGS_ITEM_STATUS_UPDATE', body, callback });

export const PutVndrItemUnitStatusUpdate = (body, callback) => ({ type: 'PUT_VNDR_ORGS_ITEM_UNIT_STATUS_UPDATE', body, callback });

