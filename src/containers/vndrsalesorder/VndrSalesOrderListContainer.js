/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { useParams } from 'react-router-dom';

import VndrSalesOrderListComponent from '../../components/vndrsalesorder/VndrSalesOrderListComponent'
const VndrSalesOrderListContainer = () => {
  const { vndrOrg, voName, voCode } = useParams();
  return (
    <div>
      <VndrSalesOrderListComponent vndrOrg={vndrOrg} voName={voName} voCode={voCode} />
    </div>
  )
}
export default VndrSalesOrderListContainer;