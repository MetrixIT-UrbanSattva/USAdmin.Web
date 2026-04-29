/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import classnames from 'classnames';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';
import moment from 'moment';

import profileImg from '../../assets/img/avatars/avatar.jpg';
import { postVocUserView, postVocUserEdit } from '../../actions/customers/CustomersActions';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import localForage from '../../hooks/localForage';

class MyAccountComponent extends React.PureComponent  {

  constructor(props) {
    super(props);
    this.state = {
      showMore: false,
      editProfileModal: false,
      userData: props.userData || {},
      recordId: props.recordId,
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

  componentDidUpdate(prevProps, prevState) {
    const userData = this.props.userData;
     const preUserData = prevProps.userData;
    if(userData._id !== preUserData._id) {
      const result = this.setUserData(userData);
      this.setState({ recordId: this.props.recordId, ...result });
    }
  }

  setUserData(userData) {
    return {
      userData: userData,
      voName: userData.voName,
      custName: userData.pName,
      displayName: userData.mName,
      userId: userData.refUID,
      status: userData.uHoda,
      primaryType: userData.mpType,
      primary: userData.myPrimary,
      mobCc: userData.mobCc,
      mobNumber: userData.mobNum,
      altMobCc: userData.altMobCc,
      altMobNumber: userData.altMobNum,
      emailId: userData.emID,
      altEmailId: userData.altEmID,
      dob: userData.ptRoju,
      gender: userData.lingam
    };
  }

  handlePrimaryType = (e) => {
    const primaryType = e.target.value;
    const { emailId, mobCc, mobNumber } = this.state;
    this.setState({ primaryType, primary: (primaryType === 'Email' ? emailId : mobCc + mobNumber), errorMessage: '' });
  }

  handleEdit = () => {
    const { custName, displayName, userId, status, primaryType, primary, mobNumber, altMobNumber,
      emailId, altEmailId, dob, gender, recordId } = this.state;
    const mobCc = mobNumber ? this.state.mobCc : '';
    const altMobCc = altMobNumber ? this.state.altMobCc : '';
    const phRegex = /^\d{10}$/;
    const emailIdVld = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    if (!custName) {
      this.setState({ errorMessage: 'Full Name is Required' });
    } else if (!displayName) {
      this.setState({ errorMessage: 'Short Name is Required' });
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
        emailId, altEmailId, dob, gender, recordId
      };
      this.props.postVocUserEdit(reqObj, (resObj) => {
        if (resObj && resObj.status == '200') {
          setTimeout(() => {
            this.setState({ isDisable: false, userData: resObj.resData });
            this.handleClose();
          }, 100);
        } else {
          setTimeout(() => {
            this.setState({ isDisable: false, errorMessage: 'Vendor Customer User Update Failed' });
          }, 100);
        }
      });
    }
  }

  handleShowMore = () => this.setState({ showMore: !this.state.showMore });
  editProfile = () => this.setState({ editProfileModal: true });
  handleClose = () => this.setState({ editProfileModal: false });

  render() {
    const { voName, custName, displayName, userId, status, primaryType, primary, mobCc, mobNumber, altMobCc, altMobNumber,
      emailId, altEmailId, dob, gender, errorMessage, isDisable, userData } = this.state;
    return (
      <div>
        <div>
          <div className='card-header'>
            <div className='card-actions float-end'>
              <div className='dropdown position-relative'>
                <a onClick={this.handleShowMore} data-bs-toggle='dropdown' data-bs-display='static'>
                  <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' className='feather feather-more-horizontal align-middle'><circle cx='12' cy='12' r='1'></circle><circle cx='19' cy='12' r='1'></circle><circle cx='5' cy='12' r='1'></circle></svg>
                </a>

                {/* <div className='dropdown-menu dropdown-menu-end'> */}
                <div className={classnames('dropdown-menu dropdown-menu-end', { 'show': this.state.showMore })} aria-labelledby='messagesDropdown'>
                  <a className='dropdown-item' onClick={this.editProfile}>Edit Profile</a>
                </div>
              </div>
            </div>
            <h5 className='card-title mb-0'>Profile info</h5>
          </div>
          <div className='card-body py-4'>
            <div className='row g-0'>
              <div className='col-sm-2 col-xl-12 col-xxl-2 text-center'>
                <img src={profileImg} alt='Stacie Hall' className='img-fluid rounded-circle mb-2' width='150' height='150' />
              </div>
            </div>
            <table className='table my-2' >
              <tbody>
                <tr>
                  <th>Vendor Name</th>
                  <td>{userData.voName}</td>
                </tr>
                <tr>
                  <th>Full Name</th>
                  <td>{userData.pName}</td>
                </tr>
                <tr>
                  <th>Display Name</th>
                  <td>{userData.mName}</td>
                </tr>
                <tr>
                  <th>User ID</th>
                  <td>{userData.refUID}</td>
                </tr>
                <tr>
                  <th>Primary</th>
                  <td>{userData.mpType}</td>
                </tr>
                <tr>
                  <th>Mobile Number</th>
                  <td> {userData.mobCc + ' ' + userData.mobNum}</td>
                </tr>
                <tr>
                  <th>Alternate Mobile Number</th>
                  <td>{userData.altMobCc + ' ' + userData.altMobNum}</td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>{userData.emID}</td>
                </tr>
                <tr>
                  <th>Alternate Email</th>
                  <td> {userData.altEmID}</td>
                </tr>
                <tr>
                  <th>DOB</th>
                  <td>{userData.ptRoju ? moment(moment(userData.ptRoju, 'YYYY-MM-DD')).format('DD MMM, YYYY') : ''}</td>
                </tr>
                <tr>
                  <th>Gender</th>
                  <td> {userData.lingam}</td>
                </tr>
                <tr>
                  <th>Status</th>
                  <td>{userData.uHoda}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <Modal show={this.state.editProfileModal} onHide={this.handleClose} className='modal-lg'>
          <Modal.Header closeButton>
            <Modal.Title>Edit Profile</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form>
              <div className='row'>
                <div className='col-md-8'>
                  <div className='row'>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Vendor</label>
                      <input type='text' className='form-control' readOnly={true} value={voName} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Full Name<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Full Name' value={custName} onChange={(e) => this.setState({ custName: e.target.value, errorMessage: '' })} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Display Name<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={displayName} placeholder='Display Name' onChange={(e) => this.setState({ displayName: e.target.value, errorMessage: '' })} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>User ID<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={userId} placeholder='User ID' onChange={(e) => this.setState({ userId: e.target.value, errorMessage: '' })} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Status</label>
                      <select className='form-select form-select-md' value={status} onChange={(e) => this.setState({ status: e.target.value, errorMessage: '' })}>
                        <option value='Active'>Active</option>
                        <option value='Inactive'>Inactive</option>
                      </select>
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Primary</label>
                      <select className='form-select form-select-md' value={primaryType} onChange={this.handlePrimaryType}>
                        <option value='Email'>Email</option>
                        <option value='Mobile'>Mobile</option>
                      </select>
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Mobile Number{primaryType == 'Mobile' && <span className='text-danger'>*</span>}</label>
                      <select className='w-auto bg-light form-select' value={mobCc} onChange={(e) => this.setState({ mobCc: e.target.value, primary: (primaryType == 'Mobile' ? e.target.value + mobNumber : primary) })}>
                        {MobCountryCodes.map((mcc, i) => <option key={mcc} value={mcc}>{mcc}</option>)}
                      </select>
                      <input type='text' className='form-control' value={mobNumber} placeholder='Mobile Number' maxLength='10'
                        onChange={(e) => this.setState({ mobNumber: e.target.value, primary: (primaryType == 'Mobile' ? mobCc + e.target.value : primary), errorMessage: '' })} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Alternate Mobile Number</label>
                      <select className='w-auto bg-light form-select' value={altMobCc} onChange={(e) => this.setState({ altMobCc: e.target.value })}>
                        {MobCountryCodes.map((mcc, i) => <option key={i} value={mcc}>{mcc}</option>)}
                      </select>
                      <input type='text' className='form-control' onChange={(e) => this.setState({ altMobNumber: e.target.value, errorMessage: '' })}
                        value={altMobNumber} placeholder='Alternate MobileNumber' maxLength='10' />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Email{primaryType == 'Email' && <span className='text-danger'>*</span>}</label>
                      <input type='text' value={emailId} className='form-control' placeholder='Email' onChange={(e) => this.setState({ emailId: e.target.value, primary: (primaryType == 'Email' ? e.target.value : primary), errorMessage: '' })} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputUsername' className='form-label'>Alternate Email</label>
                      <input type='text' value={altEmailId} className='form-control' placeholder='Alternate Email' onChange={(e) => this.setState({ altEmailId: e.target.value, errorMessage: '' })} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label className='form-label'>Date of Birth</label>
                      <input type='date' className='form-control' value={dob} onChange={(e) => this.setState({ dob: e.target.value })} max={moment().format('YYYY-MM-DD')} />
                    </div>
                    <div className='col-md-6 mb-3'>
                      <label for='inputState' className='form-label'>Gender</label>
                      <select className='form-select form-select-md' value={gender} onChange={(e) => this.setState({ gender: e.target.value })}>
                        <option value=''>Select Gender</option>
                        <option value='Male'>Male</option>
                        <option value='Female'>Female</option>
                        <option value='Other'>Other</option>
                      </select>
                    </div>
                  </div>

                  <span className='text-danger'>{errorMessage}</span>
                </div>
                <div className='col-md-4'>
                  <div className='text-center'>
                    <img alt='Chris Wood' src={profileImg} className='rounded-circle img-responsive mt-2' width='128' height='128' />
                    <div className='mt-2'>
                      <span className='btn btn-primary'><i className='fa fa-upload'></i> Upload</span>
                    </div>
                    <small>For best results, use an image at least 128px by 128px in .jpg format</small>
                  </div>
                </div>
              </div>

            </form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant='secondary' onClick={this.handleClose}>
              Close
            </Button>
            <Button variant='primary' disabled={isDisable} onClick={this.handleEdit}>
              Save Changes
            </Button>
          </Modal.Footer>
        </Modal>

      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  VoUserView: state.VoUserView
});
const mapDistachToProps = (dispatch) => ({
  postVocUserView: (body, cb) => dispatch(postVocUserView(body, cb)),
  postVocUserEdit: (body, cb) => dispatch(postVocUserEdit(body, cb))
});
export default connect(mapStateToProps, mapDistachToProps)(MyAccountComponent);
