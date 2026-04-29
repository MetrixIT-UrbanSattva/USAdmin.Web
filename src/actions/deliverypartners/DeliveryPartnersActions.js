/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostDeliveryPartnersList = (body, callback) => ({
  type: 'POST_DELIVERY_PARTNERS_LIST', body, callback
});

export const PostDeliveryPartnersCreate = (body, callback) => ({
  type: 'POST_DELIVERY_PARTNERS_CREATE', body, callback
});

export const PutDeliveryPartnersStatusUpdate = (body, callback) => ({
  type: 'PUT_DELIVERY_PARTNERS_STATUS_UPDATE', body, callback
});

export const PutDeliveryPartnersDelete = (id, callback) => ({
  type: 'PUT_DELIVERY_PARTNERS_DELETE', id, callback
});

