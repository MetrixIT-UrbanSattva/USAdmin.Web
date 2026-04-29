/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

const initialState = {
  itemRevRatList: [],
  itemRevRatListCount: 0
};

const ItemRevRatReducer = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;
  switch (action.type) {
  case 'SET_ITEM_REVIEW_RATINGS_DATA':
    if(data.status === '200') {
      newState.itemRevRatList = data.resData.result.itemReviewRatingListData;
      newState.itemRevRatListCount = data.resData.result.itemReviewRatingListCount;
    } else if(data.status === '204') {
      newState.itemRevRatList = [];
      newState.itemRevRatListCount = 0;
    }
    break;
  }
  return newState;
}

export default ItemRevRatReducer;
