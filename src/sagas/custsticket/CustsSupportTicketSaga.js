/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, select, takeLatest } from 'redux-saga/effects';

import apis from '../../../config/apis.json';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';

const errEmptyRes = {};
const timeOutRes = {status: '777', message: 'Server not responding'};

//--- Begin: Saga main Action Watcher generator function
function* WatchCustsSupportSaga() {
  yield takeLatest('GET_VOC_SUPPORT_LIST', workerGetVocSupportList);
  yield takeLatest('GET_VOC_SUPPORT_CREATE', workerGetVocSupportCreate);
  yield takeLatest('PUT_VOC_SUPPORT_STATUS_UPDATE', workerPutVocSupportStatusUpdate);
}

export default WatchCustsSupportSaga;
//--- End: Saga main Action Watcher generator functions

function* workerGetVocSupportList(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostCustsSupportListAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);
    yield put ({ type: 'SET_CUSTOMER_SUPPORT_TICKET_DATA', data: resObj  });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerGetVocSupportCreate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostCustsSupportCreateAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPutVocSupportStatusUpdate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutCustsSupportStatusUpdateAPI, body: action.body};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}