/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */


import React, {useState} from 'react';
import { useParams } from 'react-router-dom';

import {VoDelLocationsComponent} from '../../components/vodel-loc';

const VendorDelLocations = () => {
  const {voId, voName, voCode} = useParams();
  const vo = {voId, voName, voCode};
  const actions = {create: 'Create', edit: 'Edit', view: 'View'};
  const [show, setShow] = useState(false);
  const [action, setAction] = useState('');
  const [recordId, setRecordId] = useState('');

  const handleShow = (action, id) => {
    setRecordId(id);
    setShow(true);
    setAction(action);
  }
  const handleClose = () => {
    setShow(false);
    setAction('');
  }

  return <VoDelLocationsComponent state={{ show, vo, actions, recordId, action}}
    handleShow={handleShow} handleClose={handleClose}
  />;
}
 
export default VendorDelLocations;
