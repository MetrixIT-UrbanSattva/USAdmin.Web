/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, takeLatest } from 'redux-saga/effects';
import {postApiCall} from '../../server/ApiCallManager';
import apis from '../../../config/apis.json';

const emptyObj = {};
const snr = { statusCode: '777', statusMessage: 'Server not responding' };

function* WatchVoPoInvsSaga() {
  yield takeLatest('POST_VNDR_PO_INVOICE_CREATE', workerPostVndrPoInvoiceCreate);
  yield takeLatest('POST_VNDR_PO_INVOICE_LIST', workerPostVndrPoInvoiceList);
  yield takeLatest('POST_VNDR_PO_INVOICE_LINES_LIST', workerPostVndrPoInvoiceLinesList);
  yield takeLatest('POST_VNDR_PO_INVOICE_LINES_DATA_BY_ID', workerPostVndrPoInvoiceView);
}
export default WatchVoPoInvsSaga;

function* workerPostVndrPoInvoiceCreate(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrPoInvoiceCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVndrPoInvoiceList(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrPoInvoiceListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}
function* workerPostVndrPoInvoiceLinesList(action) {
  const apiTimeOut = setTimeout(() => {
    action.callback(snr);
  }, 30000);
  try {
    const obj = { apiUrl: apis.kmvaPostVndrPoInvoiceLinesListAPI, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}

function* workerPostVndrPoInvoiceView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(snr); }, 30000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostVndrPoInvoiceViewAPI + action.recordId };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}