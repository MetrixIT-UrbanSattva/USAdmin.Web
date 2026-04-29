/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, {useEffect, useState} from 'react';
import {Routes, Route, useLocation} from 'react-router-dom';

import hashHistory from './hashHistory';
import localForage from './hooks/localForage';

import './i18n';

import {UserLogin, UserLoginForgotPassword, UserLoginOtpVerification, UserResetPassword} from './containers/login';
import {HomePage} from './containers/home';
import {ProductsPage} from './containers/products';
import {VocUsersList, VocUserProfile} from './containers/customers';
import {VendorOrganisation} from './containers/vendororgs';
import {VendorItemsListPage} from './containers/vendoritems';
import {MonthBaskets} from './containers/mbasket';
import {AdminUsersList} from './containers/adminusers';
import {VendorBranches} from './containers/vobranches';
import { ProfileSettings } from './containers/profile';
import {DeliveryPartners} from './containers/deliverypartners';
import {VoItemsStockContainer} from './containers/voitems-stock';
import {VoPoInvsContainer} from './containers/vopoinvs';
import { VndrSalesOrderListContainer } from './containers/vndrsalesorder';
import {VendorDelLocations} from './containers/vodel-loc';
import {ItemReviewRating} from './containers/ItemReviewRating';
import VoOffersList from './containers/offer/VoOffersList';
import {WarehouseListPage} from './containers/warehouses';
import CustsSupportTicketList from './containers/custsticket/CustsSupportTicketList';
import ItemReviewRatingReports from './containers/ItemRRReports/ItemRRReports';

const App = () => {
  const location = useLocation();

  useEffect(() => {
    handleUserLogin();
  }, [location]);

  const handleUserLogin = async () => {
    if(location.pathname !== '/' && location.pathname !== '/login') {
      const userObj = await localForage.getItem('userInfo');
      const userData = userObj.value;
      const atObj = await localForage.getItem('accesstoken');
      const accesstoken = atObj.value;
      if(!userData || !userData.userId || !accesstoken) {
        hashHistory.push('/');
      }
    }
  }

  return (
    <div>
      <Routes>
        <Route path="/" element={<UserLogin />} />
        <Route path="login" element={<UserLogin />} />
        <Route path="forgot/password" element={<UserLoginForgotPassword />} />
        <Route path="otp/verification" element={<UserLoginOtpVerification />} />
        <Route path="reset/password" element={<UserResetPassword />} />
        <Route path="home" element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="customers" element={<VocUsersList />} />
        <Route path="vendors" element={<VendorOrganisation />} />
        <Route path="vendors/items" element={<VendorItemsListPage />} />
        <Route path="mbaskets" element={<MonthBaskets />} />
        <Route path="adminusers" element={<AdminUsersList />} />
        <Route path="vendors/branches" element={<VendorBranches />} />
        <Route path="profile-settings" element={<ProfileSettings />} />
        <Route path="delivery-partners" element={<DeliveryPartners />} />
        <Route path="user_profile/:id" element={<VocUserProfile />} />
        <Route path="vendors/items/stock" element={<VoItemsStockContainer />} />
        <Route path="vendors/pos/invoices" element={<VoPoInvsContainer />} />
        <Route path="wareHouse" element={< WarehouseListPage />} />
        <Route path="vendors/sales-orders/:vndrOrg/:voName/:voCode" element={<VndrSalesOrderListContainer />} />
        <Route path ="vendors/del-locations/:voId/:voName/:voCode" element={<VendorDelLocations />}/>
        <Route path="item_review" element={<ItemReviewRating />} />
        <Route path="offer" element={<VoOffersList/>} />
        <Route path="ticket" element={<CustsSupportTicketList/>} />
        <Route path="item_review_reports" element={<ItemReviewRatingReports />} />
      </Routes>
    </div>
  );
}

export default App;
