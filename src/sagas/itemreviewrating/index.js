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

function* WatchItemReviewRatingSagas() {
  yield takeLatest('POST_ITEM_REVIEW_RATING_LIST', workerPostItemReviewRatingList);
  yield takeLatest('POST_ITEM_REVIEW_RATING_CREATE', workerPostItemReviewRatingCreate);
  yield takeLatest('POST_ITEM_REVIEW_RATING_VIEW', workerPostItemReviewRatingView);
  yield takeLatest('PUT_ITEM_REVIEW_RATING_UPDATE', workerPutItemReviewRatingUpdate);
  yield takeLatest('PUT_ITEM_REVIEW_RATING_STATUS_UPDATE', putItemReviewRatingStatusUpdate);
  yield takeLatest('PUT_ITEM_REVIEW_RATING_DELETE', putItemReviewRatingDelete);

}
export default WatchItemReviewRatingSagas;

function* workerPostItemReviewRatingList(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.postItemReviewRatingList, body: action.body };
    const resObj = yield call(postApiCall, obj);
    yield put({ type: 'SET_ITEM_REVIEW_RATINGS_DATA', data: resObj });

    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* workerPostItemReviewRatingCreate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.postItemReviewRatingCreate, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* workerPostItemReviewRatingView(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.postItemReviewRatingView, body: action.body };
    const resObj = yield call(postApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* workerPutItemReviewRatingUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.putItemReviewRatingEdit, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* putItemReviewRatingStatusUpdate(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.putItemReviewRatingStatusUpdate, body: action.body };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}

function* putItemReviewRatingDelete(action) {
  const apiTimeOut = setTimeout(() => { action.callback(timeOutRes) }, 30000);
  try {
    const obj = { apiUrl: apis.putItemReviewRatingDelete + action.id  };
    const resObj = yield call(putApiCall, obj);
    clearTimeout(apiTimeOut);
    action.callback(resObj);
  } catch (error) {
    clearTimeout(apiTimeOut);
    action.callback(errEmptyRes);
  }
}



