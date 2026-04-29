/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const PostVndrPoInvoiceCreate = (body, callback) => ({ type: 'POST_VNDR_PO_INVOICE_CREATE', body, callback });
export const PostVndrPoInvoiceList = (body, callback) => ({ type: 'POST_VNDR_PO_INVOICE_LIST', body, callback });
export const PostVndrPoInvoiceLinesList = (body, callback) => ({ type: 'POST_VNDR_PO_INVOICE_LINES_LIST', body, callback });
export const PostVndrPoInvoiceViewById = (recordId, callback) => ({type: 'POST_VNDR_PO_INVOICE_LINES_DATA_BY_ID', recordId, callback});
