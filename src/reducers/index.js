/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { combineReducers } from 'redux';

import LoginReducer from './login/LoginReducer';
import VoBranchesReducer from './vendors/VoBranchesReducer';
import VoItemDetailsReducer from './vndrItemDetails/VoItemDetailsReducer';
import VoDelLocationReducer from './vodellocations/VoDelLocation';
import ItemRevRatReducer from './itemRvndRtngs/ItemRevRatReducer';
import UseraddressReducer from './customer/UseraddressReducer';
import CustsSupportReducer from './custsticket/CustsSupportTicketReducer';

const appReducer =  combineReducers({
  LoginReducer,
  VoBranchesReducer,
  VoItemDetailsReducer,
  VoDelLocationReducer,
  ItemRevRatReducer,
  UseraddressReducer,
  CustsSupportReducer
});

const rootReducer = (state, action) => {
  if (action.type === 'USER_LOGGED_OUT') {
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
