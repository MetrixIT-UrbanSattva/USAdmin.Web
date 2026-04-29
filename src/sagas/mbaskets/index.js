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

function* WatchMonthBasketsSaga() {
  yield takeLatest('GET_VO_MONTH_BASKETS_LIST', workerGetVoMonthBasketsList);
  yield takeLatest('GET_VO_MONTH_BASKETS_VIEW', workerGetVoMonthBasketView);
  yield takeLatest('GET_VO_MONTH_BASKETS_UPDATE', workerGetVoMonthBasketUpdate);
  yield takeLatest('GET_VO_MONTH_BASKETS_DELETE', workerGetVoMonthBasketDelete);
  yield takeLatest('GET_VO_MONTH_BASKETS_DEFAULT', workerGetVoMonthBasketDefault);
  yield takeLatest('POST_VO_MONTH_BASKET_CREATE', workerPostVoMonthBasketCreate);
}
export default WatchMonthBasketsSaga;

function* workerGetVoMonthBasketsList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostMonthBasketsListAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerGetVoMonthBasketView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostMonthBasketViewAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerGetVoMonthBasketUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostMonthBasketUpdateAPI, body: action.body };
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerGetVoMonthBasketDelete(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostMonthBasketDeleteAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerGetVoMonthBasketDefault(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostMonthBasketDefaultAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVoMonthBasketCreate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostMonthBasketCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
