/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

const initialState = {
  voBranchesList: [],
  voBranchesListCount: 0
};

const VoBranchesReducer = (state = initialState, action) => {
  const newState = { ...state };
  const data = action.data;
  switch (action.type) {
  case 'SET_BRANCHES_LIST_DATA_RES':
    if(data.status === '200') {
      newState.voBranchesList = data.resData.result.branchesList;
      newState.voBranchesListCount = data.resData.result.branchesListCount;
    } else if(data.status === '204') {
      newState.voBranchesList = [];
      newState.voBranchesListCount = 0;
    }
    break;
  }
  return newState;
}

export default VoBranchesReducer;
