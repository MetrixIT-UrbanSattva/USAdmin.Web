/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import {call, put, select, takeLatest} from 'redux-saga/effects';

import apis from '../../../config/apis.json';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

function* WatchVoDeliveryLoSaga() {
  yield takeLatest('POST_VO_DELIVERY_LO_CREATE', workerPostVoDeliveryLoCreate);
  yield takeLatest('POST_VO_DELIVERY_LO_LIST', workerPostVoDeliveryLoList);
  yield takeLatest('POST_VO_DELIVERY_LO_VIEW', workerPostVoDeliveryLoView);
  yield takeLatest('PUT_VO_DELIVERY_LO_DELETE', workerPostVoDeliveryLoDelete);
  yield takeLatest('PUT_VO_DELIVERY_LO_STATUS', workerPostVoDeliveryLoStatus);
  yield takeLatest('PUT_VO_DELIVERY_LO_EDIT', workerPostVoDeliveryLoEdit);
}

export default WatchVoDeliveryLoSaga;

function* workerPostVoDeliveryLoCreate(action) {
  const timeOutApiCall = setTimeout(() => {action.callbcak (timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPostVoDeliveryLoCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
 
function* workerPostVoDeliveryLoList(action) {
  const timeOutApiCall = setTimeout(() => {action.callbcak (timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPostVoDeliveryLoListAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody)
    yield put({ type: 'SET_VO_DEL_LO__LIST_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  } 
}

function* workerPostVoDeliveryLoView(action) {
  const timeOutApiCall = setTimeout(() => {action.callbcak (timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPostVoDeliveryLoViewAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody)
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  } 
}

function* workerPostVoDeliveryLoDelete(action) {
  const timeOutApiCall = setTimeout(() => {action.callbcak (timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPutVoDeliveryLoDeleteAPI, body: action.body };
    const resObj = yield call(putApiCall, reqBody)
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  } 
}


function* workerPostVoDeliveryLoStatus(action) {
  const timeOutApiCall = setTimeout(() => {action.callbcak (timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPutVoDeliveryLoStatusAPI, body: action.body };
    const resObj = yield call(putApiCall, reqBody)
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  } 
}


function* workerPostVoDeliveryLoEdit(action) {
  const timeOutApiCall = setTimeout(() => {action.callbcak (timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPutVoDeliveryLoEditAPI, body: action.body };
    const resObj = yield call(putApiCall, reqBody)
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  } 
}