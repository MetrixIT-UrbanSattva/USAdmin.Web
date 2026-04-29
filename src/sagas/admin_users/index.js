/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import {put, select, call, takeLatest } from 'redux-saga/effects';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';
import config from '../../../config/apis.json';

const errEmptyRes = {};
const timeOutRes = {status: '777', message: 'Server not responding'};

//--- Begin: Saga main Action Watcher generator function
function* WatchAdminUsersSaga() {
  yield takeLatest('GET_ADMIN_USERS_LIST', workerGetAdminUsersList);
  yield takeLatest('GET_ADMIN_USER_DATA_BY_ID', workerGetAdminUserDataById);
  yield takeLatest('PUT_ADMIN_USER_DETAILS_UPDATE', workerPutAdminUserDetailsUpdate);
}
export default WatchAdminUsersSaga;
//--- End: Saga main Action Watcher generator function

function* workerGetAdminUsersList(action) {
  const timeOutApiCall = setTimeout(() => {  action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.getAdminUsersListApi, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerGetAdminUserDataById(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.postAdminUserViewApi + action.recordId };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}


function* workerPutAdminUserDetailsUpdate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes); }, 50000);
  try {
    const reqObj = { apiUrl: config.kmvaPutAdminUserDetailsUpdateApi + action.recordId, body: action.reqBody};
    const resObj = yield call(putApiCall, reqObj);
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}
