/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React from "react";
import { VendorOrganisationEdit } from "../../containers/vendororgs";

const VendorOrganisationViewComponent = (props) => {
  const {vendorType, organisationName, organisationCode , mobileNumber, alternateMobileNumber, emailId, alternateEmailId, gstNumber, panNumber, cinNumber } = props.vndrOrgDts;
  return (
  props.show ? 
    <div className='container-fluid summary'>
      <div className='row'>
        <div className='col-sm-6'>
          <div className='card shadow '>
            <div className='card-header bg-soft-violet'>
              <h6 className='mb-0'>Vendor Organisation Details</h6>
              <i className="col-lg-6 col-12 text-right fa fa-edit" onClick = {props.handleEdit}/>
            </div>
              <div className='card-body'>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Vendor Type:</label>
                  </div>
                  <div className='col-9'>
                    <label>{vendorType}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Organisation Name:</label>
                  </div>
                  <div className='col-9'>
                    <label>{organisationName}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Organisation Code:</label>
                  </div>
                  <div className='col-9'>
                    <label>{organisationCode}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Mobile Number:</label>
                  </div>
                  <div className='col-9'>
                    <label>{mobileNumber}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Alternate Mobile Number:</label>
                  </div>
                  <div className='col-9'>
                    <label>{alternateMobileNumber}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Email Id:</label>
                  </div>
                  <div className='col-9'>
                    <label>{emailId}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'> Alternate Email Id:</label>
                  </div>
                  <div className='col-9'>
                    <label>{alternateEmailId}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Gst Number:</label>
                  </div>
                  <div className='col-9'>
                    <label>{gstNumber}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Pan Number:</label>
                  </div>
                  <div className='col-9'>
                    <label>{panNumber}</label>
                  </div>
                </div>
                <div className='row each-row'>
                  <div className='col-3'>
                    <label className='heading'>Cin Number:</label>
                  </div>
                  <div className='col-9'>
                    <label>{cinNumber}</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>: <VendorOrganisationEdit isViewShow = {(e) => props.isViewShow(e)} onValue={props.onValue} onChangeshow={(e) => props.isShow(e)} onChangeList={(e) => props.onChangevndrOrgList(e)}  vndrOrgDts = {vndrOrgDts}/>
  )
}

export default VendorOrganisationViewComponent;