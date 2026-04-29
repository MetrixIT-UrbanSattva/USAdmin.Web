/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import {postApiCall, putApiCall } from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const emptyObj = {};
const snr = { statusCode: '777', statusMessage: 'Server not responding' };

function* WatchVoItemDetailsSaga() {
  yield takeLatest('GET_VO_ITEM_DETAILS', workerGetVoItemDetails);
  yield takeLatest('POST_VO_ITEM_DETAILS_CREATE', workerPostVoItemDetailsCreate);
  yield takeLatest('POST_VO_ITEM_DETAILS_EDIT', workerPostVoItemDetailsEdit);
}
export default WatchVoItemDetailsSaga;

function* workerGetVoItemDetails(action) {
  const apiTimeOut = setTimeout(() => {action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.kmvaGetVoItemDetailsAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    yield put({ type: 'SET_VO_ITEM_DETAIL_VIEW_RES', data: resObj });

    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostVoItemDetailsCreate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVoItemDetailsCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVoItemDetailsEdit(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVoItemDetailsEditAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
