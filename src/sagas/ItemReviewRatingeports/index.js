/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import { postApiCall, putApiCall } from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

function* WatchItemRRReportsSagas() {
  yield takeLatest('POST_ITEM_RRREPORTS_LIST', workerPostItemRRReportsList);
  yield takeLatest('POST_ITEM_RRREPORTS_VIEW', workerPostItemRRReportsView);
  yield takeLatest('POST_ITEM_RRREPORTS_DELETE', workerPostItemRRReportsDelete);
  yield takeLatest('POST_ITEM_RRREPORTS_STATUS_UPDATE', workerPostItemRRReportsStatusUpdate);
  yield takeLatest('POST_ITEM_RRREPORTS_EDIT', workerPostItemRRReportsEdit);
}
export default WatchItemRRReportsSagas;

function* workerPostItemRRReportsList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustRRReportsListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* workerPostItemRRReportsView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustRRReportsViewAPI + action.id };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* workerPostItemRRReportsDelete(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustRRReportsDeleteAPI + action.id };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* workerPostItemRRReportsStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustRRReportsStatusUpdateAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}
function* workerPostItemRRReportsEdit(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostCustRRReportsEditAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}