
/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

  const initialState = {
    deliveryLocationList: [],
    deliveryLocationListCount: 0
  };
  
  const VoDelLocationReducer = (state = initialState, action) => {
    const newState = { ...state };
    const data = action.data;
    switch (action.type) {
    case 'SET_VO_DEL_LO__LIST_DATA_RES':
      if(data.status === '200') {
        newState. deliveryLocationList = data.resData.result. deliveryLocationList;
        newState.deliveryLocationListCount = data.resData.result.deliveryLocationListCount;
      } else if(data.status === '204') {
        newState. deliveryLocationList = [];
        newState.deliveryLocationListCount = 0;
      }
      break;
    }
    return newState;
  
  }
  
  export default  VoDelLocationReducer;
;
  