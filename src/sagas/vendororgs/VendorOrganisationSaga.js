/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import apis from '../../../config/apis.json';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';
// import * as ApiCallManager from '../../server/ApiCallManager';
import config from '../../../config/config.json';

const emptyObj = {};
const snr = { statusCode: '777', statusMessage: 'Server not responding' };
function* WatchVendorOrganisationSaga() {
  yield takeLatest('POST_VENDOR_ORGANISATION_LIST', workerPostVendorOrganisationList);
  yield takeLatest('POST_VENDOR_ORGANISATION_CREATE', workerPostVendorOrganisationCreate);
  yield takeLatest('POST_VENDOR_ORGANISATION_VIEW', workerPostVendorOrganisationView);
  yield takeLatest('PUT_VENDOR_ORGANISATION_EDIT', workerPutVendorOrganisationEdit);
  yield takeLatest('PUT_VENDOR_ORGANISATION_STATUS_UPDATE', workerPutVendorOrganisationStatusUpdate);
  yield takeLatest('PUT_VENDOR_ORGANISATION_DELETE', workerPutVendorOrganisationDelete);
}

export default WatchVendorOrganisationSaga;

function* workerPostVendorOrganisationList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.postVendorOrganisationListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostVendorOrganisationCreate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.postVendorOrganisationCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostVendorOrganisationView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.postVendorOrganisationViewAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPutVendorOrganisationEdit(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.putVendorOrganisationEditAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPutVendorOrganisationStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.putVendorOrganisationStatusAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPutVendorOrganisationDelete(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr)}, 30000);
  try {
    const obj = { apiUrl: apis.putVendorOrganisationDeleteAPI, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
