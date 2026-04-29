/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import { postApiCall, putApiCall } from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const emptyObj = {};
const snr = { statusCode: '777', statusMessage: 'Server not responding' };

function* WatchVndrSalesOrderListSaga() {
  yield takeLatest('GET_VNDR_SALES_ORDER_LIST', workerVndrSalesOrderList);
  yield takeLatest('VNDR_SALES_ORDER_VIEW', workerVndrSalesOrderView);
  yield takeLatest('VNDR_SALES_ORDER_ITEMS_VIEW', workerVndrSalesOrderItemsView);
  yield takeLatest('VNDR_SALES_ORDER_CONFIRM_UPDATE', workerVndrSalesOrderStatusUpdate);
  yield takeLatest('VNDR_SALES_ORDER_STATUS_UPDATE', workerVndrSalesOrderStatusPackUpdate);
  yield takeLatest('VNDR_SALES_ORDER_EDIT', workerVndrSalesOrderEdit);
}
export default WatchVndrSalesOrderListSaga;

function* workerVndrSalesOrderList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaGetVndrSalesOrdersListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerVndrSalesOrderView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaGetVndrSalesOrdersViewAPI + action.id };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerVndrSalesOrderItemsView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaGetVndrSalesOrdersItemsViewAPI + action.sGCode };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerVndrSalesOrderStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPutVndrSalesOrdersConfirmUpdateAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerVndrSalesOrderStatusPackUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPutVndrSalesOrderStatusUpdateAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerVndrSalesOrderEdit(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPutVndrSalesOrderEditAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}