/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { useParams } from 'react-router-dom';
import AdminUserViewComponent from '../../components/adminusers/AdminUserViewComponent';
const AdminUserView = () => {
  const { id } = useParams();
  return (
    <AdminUserViewComponent/>
  )
}
export default AdminUserView;