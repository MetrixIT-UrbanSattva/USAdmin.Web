/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostItemRRReportsList = (body, callback) => ({
  type: 'POST_ITEM_RRREPORTS_LIST', body, callback
});
export const PostItemRRReportsView = (id, callback) => ({
  type: 'POST_ITEM_RRREPORTS_VIEW', id, callback
});
export const PostItemRRReportsDelete = (id, callback) => ({
  type: 'POST_ITEM_RRREPORTS_DELETE', id, callback
});
export const PostItemRRReportsStatusUpdate = (body, callback) => ({
  type: 'POST_ITEM_RRREPORTS_STATUS_UPDATE', body, callback
});
export const PostItemRRReportsEdit = (body, callback) => ({
  type: 'POST_ITEM_RRREPORTS_EDIT', body, callback
});