/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
const initialState = {
  voUserView: {}
};

const VoUserView = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;

  switch (action.type) {
  case 'SET_VOC_USER_VIEW':
    if(data.status === '200') {
      newState.voUserView = data.resData;
    } else if(data.status === '204') {
      newState.voUserView = {};
    }
    break;
  }
  return newState;
}

export default VoUserView;
