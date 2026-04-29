/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import {postApiCall} from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const emptyObj = {};
const snr = { statusCode: '777', statusMessage: 'Server not responding' };

function* WatchVoItemsStockSaga() {
  yield takeLatest('POST_VNDR_ITEMS_STOCK_BILL_CREATE', workerPostVndrItemsStockBillCreate);
  yield takeLatest('POST_VNDR_ITEMS_STOCK_LIST', workerPostVndrItemsStockList);
  yield takeLatest('POST_VNDR_ITEMS_STOCK_MOVE_CREATE', workerPostVndrItemsStockMoveCreate);
  yield takeLatest('POST_VNDR_ITEMS_STOCK_VIEW', workerPostVndrItemsStockView);
}
export default WatchVoItemsStockSaga;

function* workerPostVndrItemsStockBillCreate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrItemsStockBillCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVndrItemsStockList(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrItemsStockListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVndrItemsStockMoveCreate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrItemsStockMoveCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVndrItemsStockView(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrItemsStockViewAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
