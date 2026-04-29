/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import { connect } from 'react-redux';
import moment from 'moment';
import profileImg from '../../assets/img/avatars/avatar.jpg';

import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { postVocUserEdit, postVocUserView } from '../../actions/customers/CustomersActions';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json'

class VocUsersEditComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      voName: '',
      custName: '',
      displayName: '',
      userId: '',
      status: '',
      primaryType: '',
      primary: '',
      mobCc: '',
      mobNumber: '',
      altMobCc: '',
      altMobNumber: '',
      emailId: '',
      altEmailId: '',
      dob: '',
      gender: '',
      errorMessage: '',
      isDisable: false
    }
  }


  componentDidMount() {
    this.postVocUserView(this.props.recordId);
  }
  postVocUserView = () => {
    const reqBody = {recordId: this.props.recordId};
    this.props.postVocUserView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const res = resObj.resData;
        const resData = this.setData(res);
        this.setState({ ...resData })
      }
    })
  }
  setData = (resObj) => {
    const mobCc = resObj.mobCc || '+91';
    const altMobCc = resObj.altMobCc || '+91';
    return {
      voName: resObj.voName,
      custName: resObj.pName,
      displayName: resObj.mName,
      userId: resObj.refUID,
      status: resObj.uHoda,
      primaryType: resObj.mpType,
      primary: resObj.myPrimary,
      mobCc, altMobCc,
      mobNumber: resObj.mobNum,
      altMobNumber: resObj.altMobNum,
      emailId: resObj.emID,
      altEmailId: resObj.altEmID,
      dob: resObj.ptRoju,
      gender: resObj.lingam
    };
  }

  handlePrimaryType = (e) => {
    const primaryType = e.target.value;
    const { emailId, mobCc, mobNumber } = this.state;
    this.setState({ primaryType, primary: (primaryType === 'Email' ? emailId : mobCc + mobNumber), errorMessage: '' });
  }

  handleEdit = () => {
    const { custName, displayName, userId, status, primaryType, primary, mobNumber, altMobNumber,
      emailId, altEmailId, dob, gender } = this.state;
    const mobCc = mobNumber ? this.state.mobCc : '';
    const altMobCc = altMobNumber ? this.state.altMobCc : '';
    const phRegex = /^\d{10}$/;
    const emailIdVld = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    if (!custName) {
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
    } else {
      this.setState({ isDisable: true });
      const reqObj = {
        custName, displayName, userId, status, primaryType, primary, mobCc, mobNumber, altMobCc, altMobNumber,
        emailId, altEmailId, dob, gender, recordId: this.props.recordId
      };
      this.props.postVocUserEdit(reqObj, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.props.getUsersListData(1, this.props.rLmt, '');
          setTimeout(() => {
            this.setState({isDisable: false});
            this.props.handleClose();
          }, 100);
        } else {
          setTimeout(() => {
            this.setState({isDisable: false, errorMessage: 'Vendor Customer User Update Failed'});
          }, 100);
        }
      });
    }
  }

  render() {
    const { voName, custName, displayName, userId, status, primaryType, primary, mobCc, mobNumber, altMobCc, altMobNumber,
      emailId, altEmailId, dob, gender, countryCode, statesList, stateCode, distsList, distCode, errorMessage, isDisable } = this.state;
    return (
      <div className='wrapper'>
        <div className='main'>
          <main className='content'>
            <div className='container-fluid p-0'>
              <div className='card-body'>
                <div className='row'>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'>Vendor</label>
                      <input type='text' readOnly={true} className='form-control' value={voName} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'> Full Name <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Full Name' value={custName}
                        onChange={(e) => this.setState({ custName: e.target.value, errorMessage: ''})} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'>Display Name <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={displayName} placeholder='Display Name'
                        onChange={(e) => this.setState({ displayName: e.target.value, errorMessage: ''})} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'> User ID <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={userId} placeholder='User ID '
                        onChange={(e) => this.setState({ userId: e.target.value, errorMessage: ''})} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Status</label>
                      <select className='form-select form-select-md' value={status}
                        onChange={(e) => this.setState({ status: e.target.value })}>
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
                          onChange={(e) => this.setState({ mobCc: e.target.value, primary: (primaryType == 'Mobile' ? e.target.value + mobNumber : primary) })}>
                          {MobCountryCodes.map((mcc, i) => <option key={i} value={mcc}>{mcc}</option>)}
                        </select>
                        <input type='text' className='form-control' value={mobNumber} placeholder='Mobile Number' maxLength='10'
                          onChange={(e) => this.setState({ mobNumber: e.target.value, primary: (primaryType == 'Mobile' ? mobCc + e.target.value : primary), errorMessage: '' })} />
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
                          onChange={(e) => this.setState({ altMobNumber: e.target.value,errorMessage: ''  })}
                          value={altMobNumber} placeholder='Alternate MobileNumber' maxLength='10' />
                      </div>
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Email {primaryType == 'Email' && <span className='text-danger'>*</span>}</label>
                      <input type='text' value={emailId} className='form-control' placeholder='Email'
                        onChange={(e) => this.setState({ emailId: e.target.value, primary: (primaryType == 'Email' ? e.target.value : primary), errorMessage:''})} />
                    </div>
                  </div>
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Alternate Email </label>
                      <input type='text' value={altEmailId} className='form-control' placeholder='Alternate Email'
                        onChange={(e) => this.setState({ altEmailId: e.target.value,errorMessage: ''  })} />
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
                  <center>
                    <span className='text-danger'>{errorMessage}</span>
                    <br />
                    <button type='button' className='btn btn-outline-primary' disabled={isDisable} onClick={this.handleEdit}>Save Changes</button>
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
  postVocUserEdit: (body, cb) => dispatch(postVocUserEdit(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  postVocUserView: (body, cb) => dispatch(postVocUserView(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VocUsersEditComponent);
