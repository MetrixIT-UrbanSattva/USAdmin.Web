/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import {call, put, select, takeLatest} from 'redux-saga/effects';

import apis from '../../../config/apis.json';
import {postApiCall, putApiCall} from '../../server/ApiCallManager';

const errEmptyRes = {};
const timeOutRes = { status: '777', message: 'Server not responding' };

//--- Begin: Saga main Action Watcher generator function
function* WatchVoBranchesSaga() {
  yield takeLatest('POST_VO_BRANCH_CREATE', workerPostVoBranchCreate);
  yield takeLatest('GET_VO_BRANCHES_LIST', workerGetVoBranchesList);
  yield takeLatest('POST_VO_BRANCHES_VIEW', workerPostVoBranchesView);
  yield takeLatest('PUT_VO_BRANCH_UPDATE', workerPutVoBranchUpdate );
}
export default WatchVoBranchesSaga;
//--- End: Saga main Action Watcher generator function

function* workerPostVoBranchCreate(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPostVndrsBranchCreateAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerGetVoBranchesList(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPostVndrsBranchesListAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);
    yield put({ type: 'SET_BRANCHES_LIST_DATA_RES', data: resObj });

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPostVoBranchesView(action) {
  const timeOutApiCall = setTimeout(() => { action.callback(timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPostVndrsBranchesViewAPI, body: action.body };
    const resObj = yield call(postApiCall, reqBody);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}

function* workerPutVoBranchUpdate(action) {
  const timeOutApiCall = setTimeout(() => {action.callback(timeOutRes) }, 50000);
  try {
    const reqBody = { apiUrl: apis.kmvaPutVndrsBranchUpdateAPI, body:action.body };
    const resObj = yield call(putApiCall, reqBody);

    clearTimeout(timeOutApiCall);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(timeOutApiCall);
    action.callback(errEmptyRes);
  }
}