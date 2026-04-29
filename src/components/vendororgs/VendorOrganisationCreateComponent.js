/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import {handlePincodeData, handleStateData, handleDistrictData, handleMandalData} from '../../hooks/AddressDependency';
import Countries from  '../../../config/data/Countries.json';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json'
import localForage from '../../hooks/localForage';

import VendorOrganisationContractCreate from './VendorOrganisationContractCreateComponent';

class VendorOrganisationCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      vendorType: 'Business',
      organisationName: '',
      vendorOrgNameLw: '',
      organisationCode: '',
      cinNumber: '',
      gstNumber: '',
      panNumber: '',
      contactPerson: '',
      mobileCountryCode: '+91',
      mobileNumber: '',
      altMobileCountryCode: '+91',
      alternateMobileNumber: '',
      emailId: '',
      alternateEmailId: '',
      status: 'Active',
      notes: '',
      houseNo: '',
      address: '',
      landMark: '',
      country: '',
      countryCode: '',
      pincode: '',
      statesList: [],
      state: '',
      stateCode: '',
      districtsList: [],
      district: 'Select',
      districtCode: '',
      mandals: [],
      mandal: 'Select',
      villagesList: [],
      village: '',
      errMsg: '',
      isTrue: true,
      vndrBody: {}
    }
  }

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
      event.preventDefault()
    }
  }
  onSubmit = async (e) => {
    const { vendorType, organisationName, vendorOrgNameLw, organisationCode, cinNumber, gstNumber, panNumber, contactPerson,
      altMobileCountryCode, mobileCountryCode, mobileNumber, alternateMobileNumber, emailId, alternateEmailId, status,
      notes, pincode, country,  countryCode, state, stateCode, district, districtCode, mandal, village, houseNo, address, landMark } = this.state;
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
      this.setState({ isTrue: false });
      const reqBody = { vendorType, organisationName, vendorOrgNameLw, organisationCode, cinNumber, gstNumber, panNumber, contactPerson, altMobileCountryCode, mobileCountryCode, mobileNumber, alternateMobileNumber, emailId, alternateEmailId, status, notes, pincode, country, countryCode, state, stateCode, district, districtCode, mandal, village, houseNo, address, landMark };
      this.setState({ vndrBody: reqBody });
      await localForage.setItem('vendorOrganation', reqBody);
    }
    e.preventDefault();
  }

  render() {
    const { vendorType, organisationName, isTrue, organisationCode, cinNumber, gstNumber, panNumber, contactPerson, mobileCountryCode,
      mobileNumber, alternateMobileNumber, altMobileCountryCode, emailId, alternateEmailId, status, countryCode, pincode, statesList, stateCode,
      districtCode, village, districtsList, mandals, villagesList, mandal, houseNo, address, landMark, errMsg } = this.state;
    return (
      <main className='content'>
        <div className='container-fluid p-0'>
          <form id='validation-form'>
            {isTrue ?
              <div className='row' >
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorType' className='form-label'>Vendor Type <span className='text-danger'>*</span> </label>
                    <select className='form-select form-select-md' defaultValue={vendorType} onChange={(e) => this.setState({ vendorType: e.target.value, errMsg: '' })}>
                      <option value='Business'>Business</option>
                      <option value='Individual'>Individual</option>
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorName' className='form-label'>Vendor Name <span className='text-danger'>*</span> </label>
                    <input type='text' className='form-control' placeholder='Vendor Name' defaultValue={organisationName} onChange={(e) => this.onChangeVndrOrg(e)} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorCode' className='form-label'>Vendor Code <span className='text-danger'>*</span> </label>
                    <input type='text-uppercase' className='form-control' placeholder='Vendor Code' minLength='3' maxLength='6' value={organisationCode} onChange={(e) => { this.setState({ organisationCode: e.target.value.toUpperCase(), errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <label htmlFor='status' className='form-label'>Status <span className='text-danger'>*</span> </label>
                  <select className='form-select form-select-md' defaultValue={status} onChange={(e) => this.setState({ status: e.target.value, errMsg: '' })}>
                    <option value='Active'>Active</option>
                    <option value='Inactive'>InActive</option>
                  </select>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='cin number' className='form-label'>Cin Number</label>
                    <input type='text' className='form-control' placeholder='Cin Number' defaultValue={cinNumber} onChange={(e) => { this.setState({ cinNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='gst#' className='form-label'>Gst Number</label>
                    <input type='text' className='form-control' placeholder='Gst Number' defaultValue={gstNumber} onChange={(e) => { this.setState({ gstNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='pan#' className='form-label'>Pan Number</label>
                    <input type='text' className='form-control' placeholder='Pan Number' defaultValue={panNumber} onChange={(e) => { this.setState({ panNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='firstName' className='form-label'>Contact Person <span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Contact Person' defaultValue={contactPerson} onChange={(e) => { this.setState({ contactPerson: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <label htmlFor='txtMobile' className='form-label'>Mobile Number<span className='text-danger'>*</span> </label>
                  <div className='d-flex'>
                    <select className='col-2' defaultValue={mobileCountryCode} onChange={(e) => this.setState({ mobileCountryCode: e.target.value, errMsg: '' })}>
                      {MobCountryCodes.map((mob, i) =>
                        <option key={i} defaultValue={mob}>{mob}</option>
                      )}
                    </select>
                    <input type='text' className='form-control' placeholder='Mobile Number' maxLength='10' defaultValue={mobileNumber} onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ mobileNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <label htmlFor='altxtMobile' className='form-label'>Alternate Mobile Number</label>
                  <div className='d-flex'>
                    <select className='col-2' defaultValue={altMobileCountryCode} onChange={(e) => this.setState({ altMobileCountryCode: e.target.value, errMsg: '' })}>
                      {MobCountryCodes.map((mob, i) =>
                        <option key={i} defaultValue={mob}>{mob}</option>
                      )}
                    </select>
                    <input type='text' className='form-control' placeholder=' Alternate Mobile Number' maxLength='10' defaultValue={alternateMobileNumber} onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ alternateMobileNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='emailId' className='form-label'>Email Id <span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Email Id' defaultValue={emailId} onChange={(e) => { this.setState({ emailId: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='altEmail' className='form-label'>Alternate Email Id</label>
                    <input type='text' className='form-control' placeholder='Alternate Email Id' defaultValue={alternateEmailId} onChange={(e) => { this.setState({ alternateEmailId: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='house#' className='form-label'>House No</label>
                    <input type='text' className='form-control' placeholder='House No' defaultValue={houseNo} onChange={(e) => { this.setState({ houseNo: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='address' className='form-label'>Address</label>
                    <input type='text' className='form-control' placeholder='Address' defaultValue={address} onChange={(e) => { this.setState({ address: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='landmark' className='form-label'>Land Mark</label>
                    <input type='text' className='form-control' placeholder='Land Mark' defaultValue={landMark} onChange={(e) => { this.setState({ landMark: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorType' className='form-label'>Country</label>
                    <select className='form-select form-select-md' value={countryCode} onChange={this.onChangeCountry}>
                     <option value=''>Select</option>
                     {Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='zip' className='form-label'>PinCode/Zip</label>
                    <input type='text' className='form-control' placeholder='Picode/Zip' maxLength='6' value={pincode} onChange={this.handleChangePincode} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='state' className='form-label'>State</label>
                    <select className="form-select form-select-md" value={stateCode} onChange={this.handleChangeState}>
                      <option value=''>Select</option>
                      {statesList.map((data, i) => <option key={i} value={data.stateCode}>{data.state}</option>)}
                    </select>             
                    </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3'>
                    <label htmlFor='city' className='form-label'>City </label>
                    <select className='form-select form-select-md' value={districtCode} onChange={this.handleChangeDist}>
                      <option value=''>Select</option>
                      {districtsList.map((data, i) => <option key={i} value={data.cityCode}>{data.city}</option>)}
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3'>
                    <label htmlFor='mandal' className='form-label'>Mandal </label>
                    <select className='form-select form-select-md' value={mandal} onChange={this.handleChangeMandal}>
                      <option value=''>Select</option>
                      {mandals && mandals.map((data, i) => <option key={i} value={data.value}>{data.value}</option>)}
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3'>
                    <label htmlFor='arealoc' className='form-label'>Village </label>
                    <select className='form-select form-select-md' value={village} onChange={(e) => this.setState({village: e.target.value, errMsg: ''})}>
                      <option value=''>Select</option>
                      {villagesList.map((data, i) => <option key={i} value={data.value}>{data.value}</option>)}
                    </select>
                  </div>
                </div>
                <div className='mb-3 text-center'>
                  <p className='text-danger'>{errMsg}</p>
                  <button className='btn btn-pill btn-success' onClick={this.onSubmit}>Next</button>
                </div>
              </div>
              : <VendorOrganisationContractCreate onChangeTrue={(e) => this.setState({ isTrue: e })} onChangeshow={(e) => this.props.show(e)} onChangeList={(e) => this.props.onChangevndrOrgList(e)} reqBody={this.state.vndrBody} />
            }
          </form>
        </div>
      </main>
    );
  }
}


const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  PostVendorOrganisationCreate: (body, cb) => dispatch(PostVendorOrganisationCreate(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VendorOrganisationCreateComponent);
