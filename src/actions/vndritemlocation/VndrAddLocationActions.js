/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const putVocAddressDelete = (body, callback) => ({
    type: 'POST_VO_ITEM_DELIVERY_LOCATION_DELETE', body, callback
  });

export const PostVoItemDeliveryLocationList = (body, callback) => ({
    type: 'POST_VO_ITEM_DELIVERY_LOCATION_LIST', body, callback
});

export const PostVoItemDelLocStaUpd = (body, callback) => ({
    type: 'POST_VO_ITEM_DLVRY_LOC_STATUS_UPDATE', body, callback
});

export const PostVoItemDelLocationsCreate = (body, callback) => ({
     type: 'POST_VO_ITEM_DEL_LOCATIONS', body, callback 
 });
   