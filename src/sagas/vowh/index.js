/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import {postApiCall, putApiCall}from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';
const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };
//--- Begin: Saga main Action Watcher generator function
function* WatchWarehouseSaga() {
  yield takeLatest('POST_WARE_HOUSE_LIST', postWarehouseList);
  yield takeLatest('CREATE_Warehouse_LIST', workerWarehouseCreate);
  yield takeLatest('POST_WAREHOUSE_VIEW', workerWarehouseView);
  yield takeLatest('PUT_WAREHOUSE_EDIT', workerWarehouseEdit);
  yield takeLatest('PUT_WAREHOUSE_DELETE', workerPutWarehouseDelete);
  yield takeLatest('POST_WAREHOUSE_STA_UPD', workerPostWarehouseStaUpd);
}
export default WatchWarehouseSaga;
//--- End: Saga main Action Watcher generator function
function* postWarehouseList(action) {
    const apiTimeOut = setTimeout(() => {
      action.callback(timeOutRes);
    }, 30000);
    try {
      const obj = { apiUrl: apis.postWarehouseListAPI, body: action.body };
      const resObj = yield call(postApiCall, obj);
      clearTimeout(apiTimeOut);
      action.callback(resObj);
    } catch (error) {
      clearTimeout(apiTimeOut);
      action.callback(errEmptyRes);
    }
  }
  
function* workerWarehouseCreate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apis.createWarehouseAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerWarehouseView(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apis.viewWarehouseAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerWarehouseEdit(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apis.putWarehouseEditAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPutWarehouseDelete(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apis.PutWarehouseDeleteAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostWarehouseStaUpd(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apis.PostWarehouseStaUpdAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}