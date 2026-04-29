/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, select, takeLatest } from 'redux-saga/effects';

import apis from '../../../config/apis.json';
import {postApiCall, putApiCall,getApiCall} from '../../server/ApiCallManager';

const errEmptyRes = {};
const timeOutRes = {status: '777', message: 'Server not responding'};

//--- Begin: Saga main Action Watcher generator function
function* WatchCustomersSaga() {
  yield takeLatest('GET_VOC_USERS_LIST', workerGetVocUsersList);
  yield takeLatest('POST_VOC_USER_CREATE', workerPostVocUserCreate);
  yield takeLatest('POST_VOC_USER_VIEW', workerPostVocUserView);
  yield takeLatest('POST_VOC_USER_EDIT', workerPostVocUserEdit);
  yield takeLatest('PUT_VOC_USER_STATUS_UPDATE', workerPutVocUserStatus);

  yield takeLatest('POST_CUST_ADDRESS_CREATE', workerPostAddressCreate);
  yield takeLatest('GET_VOC_ADDRESS_LIST', workerGetVocAddressList);
  yield takeLatest('PUT_VOC_ADDRESS_UPDATE', workerPutVocAddressUpdate);
  yield takeLatest('POST_VOC_ADDRESS_VIEW', workerpostVocAddressView);
  yield takeLatest('PUT_VOC_ADDRESS_DELETE', workerPutVocAddressDelete);
  yield takeLatest('PUT_VOC_ADDRESS_DEFAULT', workerPutVocAddressDefault);
  yield takeLatest('POST_CUST_WISH_LIST', workerPostCustWishlist);
  yield takeLatest('POST_CUST_WISH_LIST_REMOVE', workerPostCustWishlistRemove);


}
export default WatchCustomersSaga;
//--- End: Saga main Action Watcher generator functions

function* workerGetVocUsersList(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostCustomersListAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVocUserCreate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostCustomersCreateAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVocUserView(action) {

  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostCustomersViewAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);
    yield put({type:'SET_VOC_USER_VIEW',data:resObj});
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVocUserEdit(action) {

  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPostCustomersEditAPI, body: action.body};
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPutVocUserStatus(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutCustomerStatusUpdateAPI, body: action.body};
    const resObj = yield call(putApiCall, reqObj);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostAddressCreate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqObj = { apiUrl: apis.postCustAddressCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
function* workerGetVocAddressList(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaGetVocAddressListAPI + action.usrId};
    const resObj = yield call(getApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
function* workerPutVocAddressDelete(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutVocAddressDeleteAPI + action.id};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
function* workerPutVocAddressDefault(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    const reqObj = {apiUrl: apis.kmvaPutVocAddressDefaultAPI + action.id};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
function* workerPutVocAddressUpdate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPutVocAddressUpdateAPI, body: action.body };
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerpostVocAddressView(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostVocAddressViewAPI + action.id };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostCustWishlist(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostCustWishlistAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostCustWishlistRemove(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostCustWishlistRemoveAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
