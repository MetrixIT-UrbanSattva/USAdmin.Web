/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import moment from 'moment';

import { postVocUserCreate } from '../../actions/customers/CustomersActions';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';

import Countries from '../../../config/data/Countries.json';
import CountryStates from '../../../config/data/CountryStates.json';
import StateDistricts from '../../../config/data/StateDistricts.json';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json'

class VocUsersCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      vndrOrgsList: [],
      vendorOrgId: '',
      voName: '',
      voCode: '',
      custName: '',
      displayName: '', 
      userId: '',
      status: '',
      primaryType: '',
      primary: '',
      mobCc: '+91',
      mobNumber: '',
      altMobCc: '+91',
      altMobNumber: '',
      emailId: '',
      altEmailId: '',
      dob: '',
      gender: '',
      countryCode: '',
      statesList: [],
      stateCode: '',
      distsList: [],
      distCode: '',
      errorMessage: '',
      isDisable: false
    }
  }

  componentDidMount() {
    this.getVndrOrgList();
  }
  getVndrOrgList = () => {
    const reqBody = { activePage: 1, pageLimit: 50, searchString: '' };
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList });
      }
    });
  }
  handleVndrOrg = (e) => {
    const vendorOrgId = e.target.value;
    const { vndrOrgsList } = this.state;
    const voOrgList = vendorOrgId ? vndrOrgsList.filter((each) => each._id == vendorOrgId) : [{}];
    const voCode = voOrgList[0].voCode;
    const voName = voOrgList[0].voName;
    this.setState({ vendorOrgId, voName, voCode, errorMessage: (vendorOrgId ? '' : 'Vendor Name is Required') });
  }

  handlePrimaryType = (e) => {
    const primaryType = e.target.value;
    if (primaryType) {
      const {emailId, mobCc, mobNumber} = this.state;
      this.setState({ primaryType, primary: (primaryType === 'Email' ? emailId : mobCc + mobNumber), errorMessage: '' });
    } else {
      this.setState({ primaryType, primary: '', errorMessage: 'Primary is required' });
    }
  }

  handleCreate = () => {
    const {vendorOrgId, voName, voCode, custName, displayName, userId, status, primaryType, primary, mobNumber, altMobNumber,
      emailId, altEmailId, dob, gender, countryCode, stateCode, distCode} = this.state;
    const mobCc = mobNumber ? this.state.mobCc : '';
    const altMobCc = altMobNumber ? this.state.altMobCc : '';
    const phRegex = /^\d{10}$/;
    const emailIdVld = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    if (!vendorOrgId) {
      this.setState({ errorMessage: 'Vendor Name is Required' });
    } else if (!custName) {
      this.setState({ errorMessage: 'Full Name is Required' });
    } else if (!displayName) {
      this.setState({ errorMessage: 'Display/Short Name is Required' });
    } else if (!userId) {
      this.setState({ errorMessage: 'Users ID is Required' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is Required' });
    } else if (!primaryType) {
      this.setState({ errorMessage: 'Primary is Required' });
    } else if (primaryType === 'Mobile' && !mobNumber) {
      this.setState({ errorMessage: 'Mobile Number is Required' });
    } else if (mobNumber && !phRegex.test(mobNumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    } else if (altMobNumber && !phRegex.test(altMobNumber)) {
      this.setState({ errorMessage: 'Invalid Alternate Mobile Number' });
    } else if (primaryType === 'Email' && !emailId) {
      this.setState({ errorMessage: 'Email is Required' });
    } else if (emailId && !emailIdVld.test(emailId)) {
      this.setState({ errorMessage: 'Invalid Email' });
    } else if (altEmailId && !emailIdVld.test(altEmailId)) {
      this.setState({ errorMessage: 'Invalid Alternate Email' });
    } else if (!countryCode) {
      this.setState({ errorMessage: 'Country is Required' });
    } else if (!stateCode) {
      this.setState({ errorMessage: 'State is Required' });
    } else if (!distCode) {
      this.setState({ errorMessage: 'District is Required' });
    } else {
      this.setState({isDisable: true});
      const reqObj = {
        vendorOrgId, voName, voCode, custName, displayName, userId, status, primaryType, primary, mobCc, mobNumber, altMobCc, altMobNumber,
        emailId, altEmailId, dob, gender, countryCode, stateCode, distCode
      };
      this.props.postVocUserCreate(reqObj, (resObj) => {
        if (resObj.status == '200') {
          this.props.getUsersListData(1, this.props.rLmt, '');
          setTimeout(() => {
            this.setState({isDisable: false});
            this.props.handleClose();
          }, 100);
        } else {
          setTimeout(() => {
            this.setState({isDisable: false, errorMessage: 'Vendor Customer User Creation Failed'});
          }, 100);
        }
      });
    }
  }

  render() {
    const {vndrOrgsList, vendorOrgId, custName, displayName, userId, status, primaryType, primary, mobCc, mobNumber, altMobCc, altMobNumber,
      emailId, altEmailId, dob, gender, countryCode, statesList, stateCode, distsList, distCode, errorMessage, isDisable} = this.state;
    return (
      <div className='wrapper'>
        <div className='main'>
          <main className='content'>
            <div className='container-fluid p-0'>
              <div className='card-body'>
                <div className='row'>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'>Vendor Name <span className='text-danger'>*</span></label>
                      <select className='form-control' value={vendorOrgId} onChange={this.handleVndrOrg}>
                        <option value=''>Select Vendor</option>
                        {vndrOrgsList.map((voObj, i) => <option key={voObj._id} value={voObj._id}>{voObj.voName}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'> Full Name <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Full Name' value={custName}
                        onChange={(e) => this.setState({ custName: e.target.value, errorMessage: '' })} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'>Display Name <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={displayName} placeholder='Display Name'
                        onChange={(e) => this.setState({ displayName: e.target.value, errorMessage: '' })} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'> User ID <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={userId} placeholder='User ID '
                        onChange={(e) => this.setState({ userId: e.target.value, errorMessage: '' })} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Status <span className='text-danger'>*</span></label>
                      <select className='form-select form-select-md' value={status}
                        onChange={(e) => this.setState({ status: e.target.value, errorMessage: '' })}>
                        <option value=''>Select Status</option>
                        <option value='Active'>Active</option>
                        <option value='Inactive'>Inactive</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Primary<span className='text-danger'>*</span></label>
                      <select className='form-select form-select-md' value={primaryType}
                        onChange={this.handlePrimaryType}>
                        <option value=''>Select Primary</option>
                        <option value='Email'>Email</option>
                        <option value='Mobile'>Mobile</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='txtMobile' className='form-label'>Mobile # {primaryType == 'Mobile' && <span className='text-danger'>*</span>}</label>
                      <div className='d-flex'>
                        <select className='w-auto bg-light form-select' value={mobCc}
                          onChange={(e) => this.setState({ mobCc: e.target.value, primary: (primaryType == 'Mobile' ? e.target.value + mobNumber : primary), })}>
                          {MobCountryCodes.map((mcc, i) => <option key={i} value={mcc}>{mcc}</option>)}
                        </select>
                        <input type='text' className='form-control' value={mobNumber} placeholder='Mobile Number' maxLength='10'
                          onChange={(e) => this.setState({mobNumber: e.target.value, primary: (primaryType == 'Mobile' ? mobCc + e.target.value : primary), errorMessage: ''})} />
                      </div>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='txtMobile form-label'>Alternate Mobile #</label>
                      <div className='d-flex'>
                        <select className='w-auto bg-light form-select' value={altMobCc}
                          onChange={(e) => this.setState({ altMobCc: e.target.value })}>
                          {MobCountryCodes.map((mcc, i) => <option key={i} value={mcc}>{mcc}</option>)}
                        </select>
                        <input type='text' className='form-control'
                          onChange={(e) => this.setState({ altMobNumber: e.target.value, errorMessage:'' })}
                          value={altMobNumber} placeholder='Alternate MobileNumber' maxLength='10' />
                      </div>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Email {primaryType == 'Email' && <span className='text-danger'>*</span>}</label>
                      <input type='text' value={emailId} className='form-control' placeholder='Email'
                        onChange={(e) => this.setState({emailId: e.target.value, primary: (primaryType == 'Email' ? e.target.value : primary), errorMessage: ''})} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Alternate Email </label>
                      <input type='text' value={altEmailId} className='form-control' placeholder='Alternate Email'
                        onChange={(e) => this.setState({ altEmailId: e.target.value, errorMessage:''  })} />
                    </div>
                  </div>
                  <div className='col-md-4'>
                    <div className='form-group date-picker'>
                      <label className='form-label'>Date of Birth</label>
                      <input type='date' className='form-control' 
                        value={dob} onChange={(e) => this.setState({ dob: e.target.value })} max={moment().format('YYYY-MM-DD')} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Gender</label>
                      <select className='form-select form-select-md' value={gender}
                        onChange={(e) => this.setState({ gender: e.target.value })}>
                        <option value=''>Select Gender</option>
                        <option value='Male'>Male</option>
                        <option value='Female'>Female</option>
                        <option value='Other'>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Country <span className='text-danger'>*</span></label>
                      <select className='form-control' id='stateName' value={countryCode} onChange={(e) => this.setState({ countryCode: e.target.value, statesList: CountryStates[e.target.value] || [], stateCode: '', districtsList: [], distCode: '', errorMessage: '' })} >
                        <option value=''>Select Country</option>
                        {Countries.map((data, i) => <option key={i} value={data.code}>{data.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>State <span className='text-danger'>*</span></label>
                      <select className='form-control' id='stateName' value={stateCode} onChange={(e) => this.setState({stateCode: e.target.value, distsList: StateDistricts[e.target.value] || [], distCode: '', errorMessage: '' })} >
                        <option value=''>Select State</option>
                        {statesList.map((data, i) => <option key={i} value={data.stateCode}>{data.stateName}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>District<span className='text-danger'>*</span></label>
                      <select className='form-control' id='districtName' placeholder='Enter City' 
                        onChange={(e) => this.setState({ errorMessage: '', distCode: e.target.value })} value={distCode} >
                        <option value=''>Select City / District</option>
                        {distsList.map((data, i) => <option key={i} value={data.distCode}>{data.distName}</option>)}
                      </select>
                    </div>
                  </div>
                  <center>
                    <span className='text-danger'>{errorMessage}</span>
                    <br/>
                    <button type='button' className='btn btn-outline-primary' disabled={isDisable} onClick={this.handleCreate}>Submit</button>
                  </center>

                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  postVocUserCreate: (body, cb) => dispatch(postVocUserCreate(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VocUsersCreateComponent);
