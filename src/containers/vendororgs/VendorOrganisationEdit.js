/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import Countries from  '../../../config/data/Countries.json';
import {handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData} from '../../hooks/AddressDependency';
import { VendorOrganisationEditComponent } from '../../components/vendororgs';
import { PutVendorOrganisationEdit } from '../../actions/vendororgs/VendorOrganisationAction';

class VendorOrganisationEdit extends React.Component {
  constructor(props) {
    super(props);
    const vndrsData = props.vndrOrgDts;
    this.state = {
      recordId: vndrsData._id,
      vendorType: vndrsData.vendorType,
      organisationName: vndrsData.organisationName,
      vendorOrgNameLw: vndrsData.vendorOrgNameLw,
      organisationCode: vndrsData.organisationCode,
      cinNumber: vndrsData.cinNumber,
      gstNumber: vndrsData.gstNumber,
      panNumber: vndrsData.panNumber,
      contactPerson: vndrsData.contactPerson,
      mobileCountryCode: vndrsData.mobileCountryCode,
      mobileNumber: vndrsData.mobileNumber,
      altMobileCountryCode: vndrsData.altMobileCountryCode,
      alternateMobileNumber: vndrsData.alternateMobileNumber,
      emailId: vndrsData.emailId,
      alternateEmailId: vndrsData.alternateEmailId,
      status: vndrsData.status,
      notes: vndrsData.notes,
      houseNo: vndrsData.houseNo,
      address: vndrsData.adress,
      landMark: vndrsData.landMark,
      country: vndrsData.country,
      countryCode: vndrsData.countryCode,
      pincode: vndrsData.pincode,
      statesList: [],
      state: vndrsData.state,
      stateCode: vndrsData.stateCode,
      districtsList: [],
      district: vndrsData.district,
      districtCode: vndrsData.districtCode,
      mandals: [],
      mandal: vndrsData.mandal,
      villagesList: [],
      village: vndrsData.village,
      errMsg: '',
      isTrue: true,
      vndrBody: {}
    }
  }

  componentDidMount = () => {
    this.setLocationData(this.state.pincode, this.state.countryCode);
  }
  setLocationData = async(pincode) => {
    const data = await handlePincodeExistsData(pincode, this.state.countryCode, this.state.stateCode, this.state.district, this.state.mandal);
    this.setState({...data});
  }
  setStateData = (data) => this.setState({ ...data });

  onChangeVndrOrg = (e) => {
    const organisationName = e.target.value;
    const vendorOrgNameLw = organisationName.toLowerCase();
    this.setState({ organisationName, vendorOrgNameLw, errMsg: '' });
  }

  onChangeCountry = (e) => {
    const countryCode = e.target.value;
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    this.setState({countryCode, country: countryData.label});
  }

  handleChangePincode = async (e) => {
    const data = await handlePincodeData(e.target.value, this.state.countryCode);
    this.setState({ ...data });
  }
  handleChangeState = async (e) => {
    const data = await handleStateData(e.target.value, this.state.statesList);
    this.setState({ ...data });
  }
  handleChangeDist = async (e) => {
    const data = await handleDistrictData(e.target.value, this.state.districtsList);
    this.setState({ ...data });
  }
  handleChangeMandal = async (e) => {
    const data = await handleMandalData(e.target.value, this.state.mandals);
    this.setState({ ...data });
  } 
  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault();
    }
  }

  onSubmit = (e) => {
    const vndrsData = this.props.vndrOrgDts;
    const { recordId, vendorType, organisationName, vendorOrgNameLw, organisationCode, cinNumber, gstNumber, panNumber,
      contactPerson, altMobileCountryCode, mobileCountryCode, mobileNumber, alternateMobileNumber, emailId, alternateEmailId,
      status, notes, country, countryCode, pincode, state, stateCode, district, mandal, village } = this.state;
    const emailValidation = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const phRegex = /^\d{10}$/;
    const gstValid = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    const panValid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!vendorType.trim()) {
      this.setState({ errMsg: 'Vendor Type is required' });
    } else if (!organisationName.trim()) {
      this.setState({ errMsg: 'Organisation Name is required' });
    } else if (!organisationCode.trim()) {
      this.setState({ errMsg: 'Organisation Code is required' });
    } else if (gstNumber && !gstValid.test(gstNumber)) {
      this.setState({ errMsg: 'Invalid Gst Number' });
    } else if (panNumber && !panValid.test(panNumber)) {
      this.setState({ errMsg: 'Invalid Pan Number' });
    } else if (!contactPerson.trim()) {
      this.setState({ errMsg: 'ContactPerson is required' });
    } else if (!mobileNumber.trim()) {
      this.setState({ errMsg: 'Mobile Number is required' });
    } else if (!phRegex.test(mobileNumber)) {
      this.setState({ errMsg: 'Invalid Mobile number' });
    } else if (mobileNumber === alternateMobileNumber) {
      this.setState({ errMsg: 'Mobile Number & Alternate Mobil Number should not be same' });
    } else if (!emailId.trim()) {
      this.setState({ errMsg: 'Email Id is required' });
    } else if (!emailValidation.test(emailId)) {
      this.setState({ errMsg: 'Invalid Email Id' });
    } else if (alternateEmailId && !emailValidation.test(alternateEmailId)) {
      this.setState({ errMsg: 'Invalid Alternate Email Id' });
    } else if (emailId === alternateEmailId) {
      this.setState({ errMsg: 'Email Id & Alternate Email Id should not be same' });
    } else {
      const reqBody = { recordId, vendorType, organisationName, vendorOrgNameLw, organisationCode, cinNumber, gstNumber, panNumber, contactPerson, altMobileCountryCode, mobileCountryCode, mobileNumber, alternateMobileNumber, emailId, alternateEmailId, status, notes, country, countryCode,  pincode, state, stateCode, district, mandal, village };
      const oldData = { recordId: vndrsData._id, vendorType: vndrsData.vendorType, organisationName: vndrsData.organisationName, vendorOrgNameLw: vndrsData.vendorOrgNameLw, organisationCode: vndrsData.organisationCode, cinNumber: vndrsData.cinNumber, gstNumber: vndrsData.gstNumber, panNumber: vndrsData.panNumber, contactPerson: vndrsData.contactPerson, altMobileCountryCode: vndrsData.altMobileCountryCode, mobileCountryCode: vndrsData.mobileCountryCode, mobileNumber: vndrsData.mobileNumber, alternateMobileNumber: vndrsData.alternateMobileNumber, emailId: vndrsData.emailId, alternateEmailId: vndrsData.alternateEmailId, status: vndrsData.status, notes: vndrsData.notes, country: vndrsData.country, countryCode: vndrsData.countryCode,  pincode: vndrsData.pincode  , state: vndrsData.state, stateCode: vndrsData.stateCode, district: vndrsData.district, mandal: vndrsData.mandal, village: vndrsData.village };
      if (JSON.stringify(oldData) != JSON.stringify(reqBody)) {
        this.props.PutVendorOrganisationEdit(reqBody, resObj => {
          if (resObj.status == '200') {
            this.props.onValue('');
            this.props.isViewShow(false);
            this.props.onChangeshow(false);
            this.props.onChangeList({ activePage: 1, pageLimit: 1, searchString: '' });
          }
        });
      } else {
        this.setState({ errMsg: 'There are no changes to update' });
      }
    }
    e.preventDefault();
  }

  render() {
    return (
      <div>
        <VendorOrganisationEditComponent
          state={this.state}
          onChangeCountry = {this.onChangeCountry}
          handleChangePincode={this.handleChangePincode}
          handleChangeState={this.handleChangeState}
          handleChangeDist={this.handleChangeDist}
          handleChangeMandal={this.handleChangeMandal}
          setStateData={this.setStateData}
          onChangeVndrOrg={this.onChangeVndrOrg}
          handleNumerical={this.handleNumerical}
          onSubmit={this.onSubmit}
        />
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PutVendorOrganisationEdit: (body, cb) => dispatch(PutVendorOrganisationEdit(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VendorOrganisationEdit);
