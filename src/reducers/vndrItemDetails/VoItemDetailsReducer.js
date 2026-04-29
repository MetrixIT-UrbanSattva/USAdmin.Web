/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

const initialState = {
  voItemDetailsList: [],
};

const VoItemDetailsReducer = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;
  switch (action.type) {
    case 'SET_VO_ITEM_DETAIL_VIEW_RES':
      if (data.status === '200') {
        newState.voItemDetailsList = data.resData.result;
      } else if (data.status === '204') {
        newState.voItemDetailsList = [];
      }
      break;
  }
  return newState;
}

export default VoItemDetailsReducer;
