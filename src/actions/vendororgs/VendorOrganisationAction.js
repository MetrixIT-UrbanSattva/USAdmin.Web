/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostVendorOrganisationList = (body, callback) => ({type: 'POST_VENDOR_ORGANISATION_LIST', body, callback});
export const PostVendorOrganisationCreate = (body, callback) => ({type: 'POST_VENDOR_ORGANISATION_CREATE', body, callback});
export const PostVendorOrganisationView = (body, callback) => ({type: 'POST_VENDOR_ORGANISATION_VIEW', body, callback});
export const PutVendorOrganisationEdit = (body, callback) => ({type: 'PUT_VENDOR_ORGANISATION_EDIT', body, callback});
export const PutVendorOrganisationStatusUpdate = (body, callback) => ({type: 'PUT_VENDOR_ORGANISATION_STATUS_UPDATE', body, callback});
export const PutVendorOrganisationDelete = (body, callback) => ({type: 'PUT_VENDOR_ORGANISATION_DELETE', body, callback});
