/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import * as ApiCallManager from '../../server/ApiCallManager';
import apicall from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

function* WatchVendorOrganisationItemSaga() {
  yield takeLatest('POST_VNDR_ORGS_ITEM_LIST', PostVndrOrgsItemsList);
  yield takeLatest('POST_VNDR_ORGS_ITEM_UNITS_LIST', PostVndrOrgsItemUnitsList);
  yield takeLatest('POST_VNDR_ORGS_ITEM_VIEW', PostVndrOrgsItemView);
  yield takeLatest('PUT_VNDR_ORGS_ITEM_UNIT_UPDATE', PutVndrOrgsItemUnitUpdate);
  yield takeLatest('PUT_VNDR_ORGS_ITEM_UNIT_DELETE', PutVndrOrgsItemUnitDelete);
  yield takeLatest('PUT_VNDR_ORGS_ITEM_STATUS_UPDATE', PutVndrOrgsItemStatusUpdate);
  yield takeLatest('PUT_VNDR_ORGS_ITEM_UNIT_STATUS_UPDATE', PutVndrOrgsItemUnitStatusUpdate);

}
export default WatchVendorOrganisationItemSaga;

function* PostVndrOrgsItemsList(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.postVndrOrgItemListAPI, body: action.body };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* PostVndrOrgsItemUnitsList(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.postVndrOrdItemUnitListAPI, body: action.body };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* PostVndrOrgsItemView(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.postVndrOrgItemViewAPI + action.id };
    const resObj = yield call(ApiCallManager.postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* PutVndrOrgsItemUnitUpdate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.putVndrOrgItemUnitUpdateAPI, body: action.body };
    const resObj = yield call(ApiCallManager.putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* PutVndrOrgsItemUnitDelete(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.putVndrOrgItemUnitDeletAPI + action.id };
    const resObj = yield call(ApiCallManager.putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* PutVndrOrgsItemStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.putVndrOrgItemStatusUpdate, body: action.body };
    const resObj = yield call(ApiCallManager.putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* PutVndrOrgsItemUnitStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(timeOutRes);
  }, 30000);
  try {
    const obj = { apiUrl: apicall.putVndrOrgItemUnitStatusUpdate, body: action.body };
    const resObj = yield call(ApiCallManager.putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}