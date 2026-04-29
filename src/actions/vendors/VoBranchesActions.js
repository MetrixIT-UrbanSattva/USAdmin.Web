/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostVoBranchCreate = (body, callback) => ({type: 'POST_VO_BRANCH_CREATE', body, callback});
export const GetVoBranchesList = (body, callback) => ({type: 'GET_VO_BRANCHES_LIST', body, callback });
export const PostVoBranchesView = (body, callback) => ({type: 'POST_VO_BRANCHES_VIEW', body, callback});
export const PutVoBranchUpdate = (body, callback) => ({type: 'PUT_VO_BRANCH_UPDATE', body, callback});
