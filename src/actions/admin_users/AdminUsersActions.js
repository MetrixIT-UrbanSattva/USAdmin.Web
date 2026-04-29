/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const GetAdminUsersList = (body, callback) => ({type: 'GET_ADMIN_USERS_LIST', body, callback});

export const GetAdminUserDataById = (recordId, callback) => ({type: 'GET_ADMIN_USER_DATA_BY_ID', recordId, callback});

export const PutAdminUserDetailsUpdate = (reqBody, recordId, callback) => ({type: 'PUT_ADMIN_USER_DETAILS_UPDATE', reqBody, recordId, callback});
