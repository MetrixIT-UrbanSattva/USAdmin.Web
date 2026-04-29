/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import axios from 'axios';
import { connect } from 'react-redux';

import config from '../../../config/apis.json';
import localForage from '../../hooks/localForage';
import {AdminUserCreateComponent} from '../../components/adminusers';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';

class AdminUserCreate extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      uploadImage: '',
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
      password: '',
      showPassword: false,
      confirmPassword: '',
      showConfirmPassword: false,
      isDisable: false,
      checked: false,
      vndrOrgsList: [],
      vendorOrgUsers: [],
      errorMessage: ''
    }
  }

  setStateData = (data) => this.setState({ ...data });

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }

  handleUserCheck = () => {
    this.setState({
      checked: !this.state.checked, vendorOrgUsers: []
    });
  }

  componentDidMount() {
    this.getVndrOrgList()
  }

  getVndrOrgList = () => {
    const reqBody = {
      activePage: 1,
      pageLimit: 20,
      searchString: ''
    }
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == 200) {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList });
      } else {
        this.setState({ vndrOrgsList: [] });
      }
    });
  }
  
  handleSelect = (vndrOrgsList) => {
    this.setState({vendorOrgUsers: vndrOrgsList })
  }

  handleRemove = (vndrOrgsList) => {
    this.setState({ vendorOrgUsers: vndrOrgsList });
  }

  handleUserCreate = async () => {
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const mobileValid = /^\d{10}$/;
    const {fullName, shortName, primaryType, primary, emailId, alternateEmail, mobNmumber, altMobileNumber, userId, status, vendorOrgUsers,
      userType, userRole, designation, dob, gender, password, confirmPassword, checked } = this.state;
    const mobCc = mobNmumber ? this.state.mobCc : '';
    const altMobCc = altMobileNumber ? this.state.altMobCc : '';

    if (!fullName) {
      this.setState({ errorMessage: 'FullName is Required' });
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
    } else if (password.length < 4) {
      this.setState({ errorMessage: 'Password should be minimum 4 characters' });
    } else if (!confirmPassword) {
      this.setState({ errorMessage: 'Confirm Password is Required' });
    } else if (password !== confirmPassword) {
      this.setState({ errorMessage: 'Password and Confirm Password should be same' });
    }else if (checked && !mobNmumber) {
      this.setState({ errorMessage: 'mobile Number is requried' });
    } else {
      this.setState({ isDisable: true });
      const  vendorOrgUsersList = [];
    vendorOrgUsers.map(item => {
      vendorOrgUsersList.push({
        voName: item.voName,
        voCode: item.voCode,
        vndrOrg: item._id
      })
    });
    const partnersList = checked ? vendorOrgUsersList : []

      const reqObj = {
        fullName, shortName, mobCc, mobNmumber, mobCcNum: mobCc + mobNmumber, altMobCc, altMobileNumber, altMobCcNum: altMobCc + altMobileNumber,
        emailId, alternateEmail, primaryType, primary, userId, status, userType, userRole, designation, checked,
        dob, gender, password, partnersList
      };
      let data = new FormData();
      data.append('userData', JSON.stringify(reqObj));
      data.append('profileImage', this.state.uploadImage);
      const accToken = await localForage.getItem('accesstoken');
      const kmvadatoken = accToken.value;
      const headers = { headers: { kmvadatoken } };
      axios.post(config.postAdminUserCreateApi, data, headers)
        .then(async (res) => {
          if (res.data.status == '200') {
            this.props.getUsersList();
            this.props.handleClose();
            await localForage.setItem('accesstoken', res.headers.kmvadatoken);
          } else {
            this.setState({ isDisable: false, errorMessage: 'User creation failed' });
          }
        }).catch((err) => {
          this.setState({  isDisable: false, errorMessage: 'User creation failed' });
        });
    }
  }

  render() {
    return <AdminUserCreateComponent state={this.state} handleNumerical={this.handleNumerical}
      handleUserCheck={this.handleUserCheck} setStateData={this.setStateData} handleSelect={this.handleSelect}
      handleRemove={this.handleRemove} handleUserCreate={this.handleUserCreate}
    />;
  }
}

const mapStateToProps = () => ({});

const mapDistachToProps = (dispatch) => ({
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(AdminUserCreate);
