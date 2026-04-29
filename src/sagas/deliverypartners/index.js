/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import {call, put, takeLatest} from 'redux-saga/effects';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

function* WatchDeliveryPartnersSagas() {
  yield takeLatest('POST_DELIVERY_PARTNERS_LIST', workerPostDeliveryPartnersList);
  yield takeLatest('POST_DELIVERY_PARTNERS_CREATE', workerPostDeliveryPartnersCreate);
  yield takeLatest('PUT_DELIVERY_PARTNERS_STATUS_UPDATE', putDeliveryPartnersStatusUpdate);
  yield takeLatest('PUT_DELIVERY_PARTNERS_DELETE', putDeliveryPartnersDelete);
}
export default WatchDeliveryPartnersSagas;

function* workerPostDeliveryPartnersList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.postDeliveryPatnersList, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* workerPostDeliveryPartnersCreate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.postDeliveryPatnersCreate, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* putDeliveryPartnersStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.putDeliveryPatnersStatusUpdate, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* putDeliveryPartnersDelete(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.putDeliveryPatnersDelete + action.id };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}


