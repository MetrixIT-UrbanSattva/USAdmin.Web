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

function* WatchUserOrdersSaga() {
  yield takeLatest('GET_CUST_ORDERS_LIST_ACTIONS', workerGetCustOrdersListActions);
}
export default WatchUserOrdersSaga;

function* workerGetCustOrdersListActions(action) {
  const apiTimeOut = setTimeout(() => {action.callback(snr);}, 50000);
  try {
    const reqObj = { apiUrl: apis.kmvaPostCustomerOrdersListActionsAPI, body: action.body };
    const resObj = yield call(postApiCall, reqObj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(emptyObj);
  }
}


