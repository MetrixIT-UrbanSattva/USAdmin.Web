/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import * as ApiCallManager from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const emptyObj = {};
const snr = { statusCode: '777', statusMessage: 'Server not responding' };

function* WatchVocCartSagas() {
  yield takeLatest('POST_CUSTOMER_CART_LIST', workerPostCustomerCartList);
  yield takeLatest('POST_CUSTOMER_CART_ITEM_VIEW', workerPostCustomerCartItemView);
  yield takeLatest('POST_CUSTOMER_CART_ITEM_UPDATE_QTY', workerPostCustomerCartItemUpdateQty);
  yield takeLatest('POST_CUSTOMER_CART_ITEM_DELETE', workerPostCustomerCartItemDelete);
}
export default WatchVocCartSagas;

function* workerPostCustomerCartList(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustomerCartListAPI, body: action.body };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostCustomerCartItemView(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustomerCartItemViewAPI, body: action.body };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostCustomerCartItemUpdateQty(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustomerCartItemUpdateQtyAPI, body: action.body };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostCustomerCartItemDelete(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustomerCartItemDeleteAPI, body: action.body };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
