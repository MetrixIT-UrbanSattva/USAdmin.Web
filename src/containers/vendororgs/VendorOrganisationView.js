/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { useState, useEffect } from "react";
import { connect } from 'react-redux';
import {VendorOrganisationViewComponent} from '../../components/vendororgs';
import { PostVendorOrganisationView } from '../../actions/vendororgs/VendorOrganisationAction';

const VendorOrganisationView = (props) => {
  const [vndrOrgDts, setVndrOrgDts] = useState({});
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reqBody = { recordId: props._id }
    props.PostVendorOrganisationView(reqBody, resObj => {
      if (resObj.status == '200') {
        setVndrOrgDts(resObj.resData);
      } else {
        setVndrOrgDts({});
      }
    })
  }, []);

  const handleEdit = () => {
    setShow(false);
  }

  return (
    <div>
      <VendorOrganisationViewComponent 
        vndrOrgDts = {vndrOrgDts}
        show = {show}
        handleEdit = {handleEdit}
        isViewShow = {props.isViewShow}
        isShow = {props.show}
        onValue={props.onValue}
        onChangevndrOrgList = {props.onChangevndrOrgList}
      />
   </div>
  )
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  PostVendorOrganisationView: (body, cb) => dispatch(PostVendorOrganisationView(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VendorOrganisationView);