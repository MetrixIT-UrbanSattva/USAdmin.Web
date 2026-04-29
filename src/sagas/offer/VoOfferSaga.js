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
function* WatchOffersSaga() {
  yield takeLatest('GET_OFFER_LIST', workerGetVoOfferList);
  yield takeLatest('POST_OFFER_CREATE', workerPostVoOfferCreate);
  yield takeLatest('POST_OFFER_VIEW', workerPostVoOfferView);
  yield takeLatest('PUT_OFFER_EDIT', workerPostVoOfferEdit);
  yield takeLatest('PUT_OFFER_STATUS_UPDATE', workerPutVoOfferStatusUpdate);
  yield takeLatest('PUT_OFFER_DELETE', workerPostVoOfferDelete);
}

export default WatchOffersSaga;
//--- End: Saga main Action Watcher generator functions

function* workerGetVoOfferList(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostOfferListAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVoOfferCreate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostOfferCreateAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVoOfferView(action) {

  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostOfferViewAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVoOfferEdit(action) {

  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutOfferEditAPI, body: action.body};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPutVoOfferStatusUpdate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutOfferrStatusUpdateAPI, body: action.body};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVoOfferDelete(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutOfferDeleteAPI, body: action.body};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
