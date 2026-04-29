/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
export const PostItemReviewRatingCreate = (body, callback) => ({
  type: 'POST_ITEM_REVIEW_RATING_CREATE', body, callback
});

export const PostItemReviewRatingList = (body, callback) => ({
  type: 'POST_ITEM_REVIEW_RATING_LIST', body, callback
});

export const PostItemReviewRatingView = (body, callback) => ({
  type: 'POST_ITEM_REVIEW_RATING_VIEW', body, callback
});

export const PostItemReviewRatingUpdate = (body, callback) => ({
  type: 'PUT_ITEM_REVIEW_RATING_UPDATE', body, callback
});

export const PutItemReviewRatingStatusUpdate = (body, callback) => ({
  type: 'PUT_ITEM_REVIEW_RATING_STATUS_UPDATE', body, callback
});

export const PutItemReviewRatingDelete = (id, callback) => ({
  type: 'PUT_ITEM_REVIEW_RATING_DELETE', id, callback
});




