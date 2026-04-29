/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import { all, fork } from 'redux-saga/effects';

import WatchUserLoginSaga from './login';
import WatchCustomersSaga from './customers';
import WatchVendorOrganisationSaga from './vendororgs/VendorOrganisationSaga'
import WatchVendorOrganisationItemSaga from './vendororgitems';
import WatchMonthBasketsSaga from './mbaskets';
import WatchAdminUsersSaga from './admin_users';
import WatchVoBranchesSaga from './vendors/vo_branches_saga';
import WatchDeliveryPartnersSagas from './deliverypartners';
import WatchVocCartSagas from './customerscart';
import WatchVoItemDetailsSaga from './vendororgitems/VoItemDetailsSaga';
import WatchWarehouseSaga from './vowh/index';
import WatchVoItemsStockSaga from './voitems-stock/index';
import WatchVoPoInvsSaga from './vopoinvs/index';
import WatchVndrSalesOrderListSaga from './vndrsalesorder/VndrSalesOrderSaga';
import WatchVoDeliveryLoSaga from './vodeliveylo/VoDeliveryLoSaga';
import WatchItemReviewRatingSagas from './itemreviewrating';
import WatchOffersSaga from './offer/VoOfferSaga';
import WatchUserOrdersSaga from './custorders';
import WatchVoItemDelivaryDetailsSaga from './vndritemlocation/vndrDelLocSaga';
import WatchCustsSupportSaga from './custsticket/CustsSupportTicketSaga';
import WatchItemRRReportsSagas from './ItemReviewRatingeports'

function* RootSaga() {
  yield all([
    fork(WatchUserLoginSaga),
    fork(WatchCustomersSaga),
    fork(WatchVendorOrganisationSaga),
    fork(WatchVendorOrganisationItemSaga),
    fork(WatchMonthBasketsSaga),
    fork(WatchAdminUsersSaga),
    fork(WatchVoBranchesSaga),
    fork(WatchDeliveryPartnersSagas),
    fork(WatchVocCartSagas),
    fork(WatchVoItemDetailsSaga),
    fork(WatchWarehouseSaga),
    fork(WatchVoItemsStockSaga),
    fork(WatchVoPoInvsSaga),
    fork(WatchVndrSalesOrderListSaga),
    fork(WatchVoDeliveryLoSaga),
    fork(WatchItemReviewRatingSagas),
    fork(WatchOffersSaga), 
    fork(WatchUserOrdersSaga),
    fork(WatchVoItemDelivaryDetailsSaga),
    fork(WatchCustsSupportSaga),
    fork(WatchItemRRReportsSagas) 
  ]);
}

export default RootSaga;
