/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

const initialState = {
  supportList: [],
  supportListCount: 0
};
const CustsSupportReducer = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;
  switch (action.type) {
  case 'SET_CUSTOMER_SUPPORT_TICKET_DATA':
    if(data && data.status == '200') {
      newState.supportList = data.resData.resArr.supportList;
      newState.supportListCount = data.resData.resArr.supportListCount;

    } else if(data.status === '204') {
      newState.supportList = [];
      newState.supportListCount = 0;
    };
    break;
  };
  return newState;
}
export default CustsSupportReducer;
