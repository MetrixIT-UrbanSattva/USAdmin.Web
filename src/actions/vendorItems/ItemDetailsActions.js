/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const GetVoItemDetails = (body, callback) => ({
  type: 'GET_VO_ITEM_DETAILS', body, callback
});

export const PostVoItemDetailsCreate = (body, callback) => ({
  type: 'POST_VO_ITEM_DETAILS_CREATE', body, callback
});

export const PostVoItemDetailsEdit = (body, callback) => ({
  type: 'POST_VO_ITEM_DETAILS_EDIT', body, callback
});
