/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

const initialState = {
  luObj: {}
};

const LoginReducer = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;
  switch (action.type) {
  case 'SET_LOGEDIN_USER_DATA_RES':
    if(data.status === '200') {
      newState.luObj = data.resData.result;
    } else {
      newState.luObj = {};
    }
    break;
  }

  return newState;
}

export default LoginReducer;
