/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

export const postWarehouseList = (body, callback) => ({type: 'POST_WARE_HOUSE_LIST', body, callback});
export const PostWareHouseCreate = (body, callback) => ({type: 'CREATE_Warehouse_LIST',body, callback});
export const PostWarehouseView = (body, callback) => ({type: 'POST_WAREHOUSE_VIEW', body, callback});
export const PutWarehouseEdit = (body, callback) => ({type: 'PUT_WAREHOUSE_EDIT', body, callback});
export const PutWarehouseDelete = (body, callback) => ({type: 'PUT_WAREHOUSE_DELETE', body, callback});
export const PostWarehouseStaUpd = (body, callback) => ({type: 'POST_WAREHOUSE_STA_UPD', body, callback});
