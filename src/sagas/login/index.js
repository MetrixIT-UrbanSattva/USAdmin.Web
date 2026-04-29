/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { call, put, select, takeLatest } from 'redux-saga/effects';

import apis from '../../../config/apis.json';
import {postApiCall} from '../../server/ApiCallManager';

const errEmptyRes = {};
const timeOutRes = {status: '777', message: 'Server not responding'};

//--- Begin: Saga main Action Watcher generator function
function* WatchUserLoginSaga() {
  yield takeLatest('POST_USER_LOGIN', workerUserLogin);
  yield takeLatest('POST_USER_FORGOT_PASSWORD', workerUserForgotPassword);
  yield takeLatest('POST_USER_OTP_VERIFICATION', workerUserOtpverification);
  yield takeLatest('POST_USER_RESET_PASSWORD', workerUserResetPassword);

}
export default WatchUserLoginSaga;
//--- End: Saga main Action Watcher generator function

function* workerUserLogin(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.kmvaPostUserLoginAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerUserForgotPassword(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.kmvaPostUserForgotPasswordAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    // yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerUserOtpverification(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.kmvaPostUserOtpVerificationAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    // yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerUserResetPassword(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes)}, 50000);
  try {
    // API calls here
    const reqBody = { apiUrl: apis.kmvaPostUserResetPasswordAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    // yield put({ type: 'SET_LOGEDIN_USER_DATA_RES', data: resObj });
    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

