/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';


import { PutAdminUserDetailsUpdate, GetAdminUserDataById } from '../../actions/admin_users/AdminUsersActions';

class AdminUserEditComponent extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      id: props.recordId,
      userData: {},
      fullName: '',
      shortName: '',
      primary: '',
      primaryType: '',
      emailId: '',
      alternateEmail: '',
      mobCc: '+91',
      mobNmumber: '',
      altMobCc: '+91',
      altMobileNumber: '',
      userId: '',
      status: '',
      userType: '',
      userRole: '',
      designation: '',
      dob: '',
      gender: '',
      errorMessage: '',
      isDisable: false,
      password: '',
      showPassword: false,
      confirmPassword: '',
      showConfirmPassword: false,
    }
  }

  componentDidMount() {
    this.userEditView();
  };

  userEditView = () => {
    const id = this.props.recordId;
    this.props.GetAdminUserDataById(id, (resObj) => {
      if (resObj.status == '200') {
        const userData = resObj.resData.result;
        const resultData = this.setData(userData);
        this.setState({ ...resultData });
      }
    });
  }
  setData = (resObj) => {
    return {
      userData: resObj,
      fullName: resObj.pName,
      shortName: resObj.mName,
      mobCc: resObj.mobCc || '+91',
      mobNmumber: resObj.mobNum,
      emailId: resObj.emID,
      userId: resObj.refUID,
      primaryType: resObj.mpType,
      primary: resObj.myPrimary,
      altMobCc: resObj.altMobCc || '+91',
      altMobileNumber: resObj.altMobNum,
      alternateEmail: resObj.altEmID,
      dob: resObj.ptRoju,
      gender: resObj.lingam,
      status: resObj.uHoda,
      userType: resObj.uRakam,
      userRole: resObj.uPatra,
      designation: resObj.uStayi
    };
  }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }

  handleuserEdit = () => {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const mobileValid = /^\d{10}$/;
    const { id, fullName, shortName, primaryType, primary, emailId, alternateEmail, mobNmumber, altMobileNumber, userId, status,
      dob, userType, userRole, designation, gender, password, confirmPassword } = this.state;
    const mobCc = mobNmumber ? this.state.mobCc : '';
    const altMobCc = altMobileNumber ? this.state.altMobCc : '';

    if (!fullName) {
      this.setState({ errorMessage: 'Full Name is Required' });
    } else if (!shortName) {
      this.setState({ errorMessage: 'Display Name is Required' });
    } else if (!primaryType) {
      this.setState({ errorMessage: 'Primary Type is Required' });
    } else if (primaryType === 'Email' && !emailId) {
      this.setState({ errorMessage: 'Email is Required' });
    } else if (emailId && !emailValid.test(emailId)) {
      this.setState({ errorMessage: 'Invalid Email' });
    } else if (alternateEmail && !emailValid.test(alternateEmail)) {
      this.setState({ errorMessage: 'Invalid Alternate Email' });
    } else if (!userId) {
      this.setState({ errorMessage: 'User ID is Required' });
    } else if (primaryType === 'Mobile' && !mobNmumber) {
      this.setState({ errorMessage: 'Mobile Number is Required' });
    } else if (mobNmumber && !mobileValid.test(mobNmumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    } else if (altMobileNumber && !mobileValid.test(altMobileNumber)) {
      this.setState({ errorMessage: 'Invalid Alternate Mobile Number' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is Required' });
    } else if (!userType) {
      this.setState({ errorMessage: 'User Type is Required' });
    } else if (!userRole) {
      this.setState({ errorMessage: 'User Role is Required' });
    } else if (password && password.length < 4) {
      this.setState({ errorMessage: 'Password should be minimum 4 characters' });
    } else if (password && !confirmPassword) {
      this.setState({ errorMessage: 'Confirm Password is Required' });
    } else if (password !== confirmPassword) {
      this.setState({ errorMessage: 'Password and Confirm Password should be same' });
    } else {
      this.setState({ isDisable: true });
      const reqObj = {
        fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc+mobNmumber, altMobCc, altMobileNumber, altMobCcNum: altMobCc+altMobileNumber,
        emailId, alternateEmail, primaryType, primary, userId, status, userType, userRole, designation,
        dob, gender, password
      };

      this.props.PutAdminUserDetailsUpdate(reqObj, id, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.props.handleCloseEdit();
          this.props.getUsersList();
        }
      });
    }
  }

  render() {
    const { fullName, shortName, primaryType, primary, emailId, alternateEmail, mobCc, mobNmumber, altMobCc, altMobileNumber, userId, status,
      userType, userRole, designation, dob, gender, errorMessage, isDisable, password, showPassword, confirmPassword, showConfirmPassword } = this.state;
    return (
      <div>
        <form id='validation-form'>
          <div className='row'>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Full Name <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' value={fullName} onChange={(e) => this.setState({ fullName: e.target.value, errorMessage: '' })} placeholder='Full Name' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Display Name <span className='text-danger'>*</span></label>
                <input type='text' className='form-control' value={shortName} onChange={(e) => this.setState({ shortName: e.target.value, errorMessage: '' })} placeholder='Display Name' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Primary <span className='text-danger'>*</span> </label>
                <select className='form-control' value={primaryType} onChange={(e) => this.setState({ primaryType: e.target.value, primary: (e.target.value === 'Email' ? emailId : mobCc + mobNmumber), errorMessage: '' })} placeholder='Primary Type' >
                  <option value='Email'>Email</option>
                  <option value='Mobile'>Mobile</option>
                </select>
              </div>
            </div>

            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Email{primaryType === 'Email' && <span className='text-danger'>*</span>}</label>
                <input type='text' className='form-control' value={emailId} onChange={(e) => this.setState({ emailId: e.target.value, primary: (primaryType === 'Email' ? e.target.value : primary), errorMessage: '' })} placeholder='Email' maxLength='80' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Alternate Email</label>
                <input type='text' className='form-control' value={alternateEmail} onChange={(e) => this.setState({ alternateEmail: e.target.value })} placeholder='Alternate Email' maxLength='80' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>User ID<span className='text-danger'>*</span></label>
                <input type='text' className='form-control' value={userId} onChange={(e) => this.setState({ userId: e.target.value, errorMessage: '' })} placeholder='User ID' />
              </div>
            </div>

            <div className='col-sm-4'>
              <div className='mb-3'>
                <label className='form-label'>Mobile Nmumber{primaryType === 'Mobile' && <span className='text-danger'>*</span>}</label>
                <div className='d-flex'>
                  <select className="form-control border-left-0" style={{ width: 'auto' }} value={mobCc} onChange={(e) => this.setState({ mobCc: e.target.value })}>
                    {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                  </select>
                  <input type='text' className='form-control' placeholder='Mobile Nmumber' value={mobNmumber} onChange={(e) => this.setState({ mobNmumber: e.target.value, primary: (primaryType === 'Mobile' ? mobCc + e.target.value : primary), errorMessage: '' })} onKeyPress={this.handleNumerical} maxLength='10' />
                </div>
              </div>
            </div>
            <div className='col-sm-4'>
              <div className='mb-3'>
                <label className='form-label'>Alternate Mobile Nmumber</label>
                <div className='d-flex'>
                  <select className="form-control border-left-0" style={{ width: 'auto' }} value={altMobCc} onChange={(e) => this.setState({ altMobCc: e.target.value })}>
                    {MobCountryCodes.map((mc, i) => <option key={'alt' + i} value={mc}>{mc}</option>)}
                  </select>
                  <input type='text' className='form-control' placeholder='Alternate Mobile Nmumber' value={altMobileNumber} onChange={(e) => this.setState({ altMobileNumber: e.target.value })} onKeyPress={this.handleNumerical} maxLength='10' />
                </div>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Status <span className='text-danger'>*</span></label>
                <select className='form-control' value={status} onChange={(e) => this.setState({ status: e.target.value, errorMessage: '' })} placeholder='Status' >
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>User Type <span className='text-danger'>*</span> </label>
                <select className='form-control' value={userType} onChange={(e) => this.setState({ userType: e.target.value, errorMessage: '' })} placeholder='User Type' >
                  <option value=''>Select</option>
                  {/* <option value='App Owner'>App Owner</option> */}
                  <option value='Accounting'>Accounting</option>
                  <option value='VC Support'>VC Support</option>
                  <option value='Vendor Support'>Vendor Support</option>
                  <option value='Vendor Onboarding'>Vendor Onboarding</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>User Role <span className='text-danger'>*</span> </label>
                <select className='form-control' value={userRole} onChange={(e) => this.setState({ userRole: e.target.value, errorMessage: '' })} placeholder='User Role' >
                  <option value=''>Select</option>
                  {/* <option value='Super Admin'>Super Admin</option> */}
                  <option value='Admin'>Admin</option>
                  <option value='Manager'>Manager</option>
                  <option value='Lead'>Lead</option>
                  <option value='Executive'>Executive</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Designation </label>
                <input type='text' className='form-control' value={designation} onChange={(e) => this.setState({ designation: e.target.value })} placeholder='Designation' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Date of Birth</label>
                <input type='date' className='form-control' value={dob} onChange={(e) => this.setState({ dob: e.target.value })} placeholder='Date of Birth' max={moment().format('YYYY-MM-DD')} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Gender</label>
                <select className='form-control' value={gender} onChange={(e) => this.setState({ gender: e.target.value })} placeholder='Gender' >
                  <option value=''>Select</option>
                  <option value='Male'>Male</option>
                  <option value='Female'>Female</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='form-group' style={{ position: 'relative' }}>
                <label className='form-label'> Password </label>
                <input type={!showPassword ? 'password' : 'text'} className='form-control' placeholder='Password' maxLength='20' value={password} autoComplete='off' onChange={(e) => this.setState({ password: e.target.value})} />
                <span onClick={() => this.setState({ showPassword: !showPassword })}>
                  {showPassword ?
                    <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} /> :
                    <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} />
                  }
                </span>
              </div>
            </div>
            <div className='col-4'>
            <div className='form-group' style={{ position: 'relative' }}>
              <label className='form-label'> Confirm Password </label>
              <input type={!showConfirmPassword ? 'password' : 'text'} className='form-control' placeholder='Confirm Password' maxLength='20' value={confirmPassword} autoComplete='off' onChange={(e) => this.setState({ confirmPassword: e.target.value})} />
              <span onClick={() => this.setState({ showConfirmPassword: !showConfirmPassword })}>
                {showConfirmPassword ?
                  <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} /> :
                  <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} />
                }
              </span>
            </div>
          </div>
          </div>

          <div className='col-sm-12 text-center'>
            <p className='text-danger'>{errorMessage}</p>
            <button className='btn btn-primary' disabled={isDisable} onClick={this.handleuserEdit}>Update</button>
          </div>
        </form>
      </div>
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PutAdminUserDetailsUpdate: (reqBody, recordId, callback) => dispatch(PutAdminUserDetailsUpdate(reqBody, recordId, callback)),
  GetAdminUserDataById: (id, cb) => dispatch(GetAdminUserDataById(id, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(AdminUserEditComponent);