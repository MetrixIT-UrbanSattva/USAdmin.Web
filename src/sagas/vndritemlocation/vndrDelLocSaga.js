/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, takeLatest } from 'redux-saga/effects';

import apis from '../../../config/apis.json';
import {putApiCall,postApiCall } from '../../server/ApiCallManager';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

//--- Begin: Saga main Action Watcher generator function
function* WatchVoItemDelivaryDetailsSaga() {
  yield takeLatest('POST_VO_ITEM_DELIVERY_LOCATION_LIST', workerPostVoItemDeliveryLocationList);
    yield takeLatest('POST_VO_ITEM_DLVRY_LOC_STATUS_UPDATE', workerPostVoItemDelLocStaUpd);
    yield takeLatest('POST_VO_ITEM_DELIVERY_LOCATION_DELETE', workerputVocAddressDelete);
    yield takeLatest('POST_VO_ITEM_DEL_LOCATIONS', workerPostVoItemDelLocationsCreate);
}

export default WatchVoItemDelivaryDetailsSaga;
//--- End: Saga main Action Watcher generator functions

function* workerPostVoItemDeliveryLocationList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl:apis.kmvaPostVoItemDeliveryLocationListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostVoItemDelLocStaUpd(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl:apis.kmvaPostVoItemDelLocStaUpdAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerputVocAddressDelete(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr) }, 30000);
  try {
    const obj = { apiUrl:apis.kmvaputVocAddressDeleteAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function*  workerPostVoItemDelLocationsCreate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostVoItemDelLocationsCreateAPI , body:action.body};
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
