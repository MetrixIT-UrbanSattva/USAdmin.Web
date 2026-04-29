/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";

import { connect } from 'react-redux';
import { putVocAddressUpdate } from "../../actions/customers/CustomersActions";
import MobCountryCodes from '../../../config/data/MobCountryCodes.json'
import Countries from '../../../config/data/Countries.json'
import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData } from '../../hooks/AddressDependency';

class MyAddressesEditComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      isDisable: false,
      statesList: [],
      districtsList: [],
      mandals: [],
      villagesList: [],
      refUID: '',
      vndrOrg: '',
      vndrOrgName: '',
      vndrOrgCode: '',
      refUniqueId: '',
      contactMobCC: '+91',
      locationName: "",
      contactName: '',
      contactMobNumber: '',
      email: '',
      houseNumber: "",
      street: "",
      landmark: "",
      countryCode: "",
      pincode: "",
      stateCode: "",
      districtCode: "",
      district: "",
      mandal: "",
      village: "",
      coOrdinates: "",
      errorMessage: '',
      id: '',
    }
  }
  componentDidMount = () => {
    this.editAddress();
  }
  editAddress = () => {
    const res = this.props.resData;
    const resData = this.setData(res);
    this.setLocationData(res);
    this.setState({ ...resData })
  }
  setData = (res) => {
    return {
      vndrOrg: res.vndrOrg,
      vndrOrgName: res.voName,
      vndrOrgCode: res.voCode,
      refUniqueId: res.refUID,
      contactMobCC: res.cMobCc,
      locationName: res.lName,
      contactName: res.cName,
      contactMobNumber: res.cMobNum,
      email: res.emID,
      houseNumber: res.intiNum,
      street: res.veedhi,
      landmark: res.lmark,
      countryCode: res.desamCode,
      country: res.desam,
      pincode: res.pincode,
      stateCode: res.rastrCode,
      districtCode: res.jillaCode,
      district: res.jilla,
      mandal: res.mandal,
      refUID: res.refUID,
      id: res._id,
      village: res.vuru,
    }
  }
  setLocationData = async (res) => {
    const data = await handlePincodeExistsData(res.pincode, res.desamCode, res.rastrCode, res.jilla, res.mandal);
    this.setState({ ...data });
  }

  countryChange = async (event) => {
    const countryCode = event.target.value;
    const { pincode } = this.state;
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    if (countryCode && pincode.length) {
      const data = await handlePincodeData(pincode, countryCode);
      this.setState({ ...data, countryCode, country: countryData.label });
    } else {
      this.setState({ countryCode, country: countryData.label, errorMessage: '' });
    }
  }

  onChangeZip = async (event) => {
    const data = await handlePincodeData(event.target.value, this.state.countryCode);
    this.setState({ ...data, errorMessage: '' });
  }

  handleStateChange = async (event) => {
    const data = await handleStateData(event.target.value, this.state.statesList);
    this.setState({ ...data, errorMessage: '' });
  }
  
  cityChange = async (event) => {
    const data = await handleDistrictData(event.target.value, this.state.districtsList);
    this.setState({ ...data, errorMessage: '' })
  }

  mandalChange = async (event) => {
    const data = await handleMandalData(event.target.value, this.state.mandals);
    this.setState({ ...data, errorMessage: '' });
  }

  handleClose = () => {
    this.setState({ editAddressModal: false, deleteAddressModal: false })
  }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45 && event.charCode == 110) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }
  
  handleUpdate = () => {
    const { locationName, contactName, contactMobCC, contactMobNumber, email, village, houseNumber, street, landmark, country, countryCode, pincode, state, id, vndrOrg, vndrOrgName,
      vndrOrgCode, stateCode, district, districtCode, mandal, refUniqueId } = this.state
    const phRegex = /^\d{10}$/;
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    if (!locationName) {
      this.setState({ errorMessage: 'Location Name is Required' });
    } else if (!contactName) {
      this.setState({ errorMessage: 'Contact Name is Required' });
    } else if (!phRegex.test(contactMobNumber)) {
      this.setState({ errorMessage: ' Mobile Number is Required' });
    } else if (!houseNumber) {
      this.setState({ errorMessage: 'House Number is Required' });
    } else if (!street) {
      this.setState({ errorMessage: 'Enter your Street Name' });
    } else if (email && !emailValid.test(email)) {
      this.setState({ errorMessage: 'Invalid Email' });
    } else if (!countryCode) {
      this.setState({ errorMessage: 'Select your Country' });
    } else if (!pincode) {
      this.setState({ errorMessage: 'Pincode is Required' });
    } else if (!stateCode) {
      this.setState({ errorMessage: 'State is Required' });
    } else if (!districtCode) {
      this.setState({ errorMessage: 'District is Required' });
    } else if (!mandal) {
      this.setState({ errorMessage: 'Mandal is Required' });
    } else if (!village) {
      this.setState({ errorMessage: 'Village is Required' });
    } else {
      this.setState({ isDisable: true });
      const reqObj = {
        locationName, landmark, contactName, contactMobCC, contactMobNumber, contactEmailId: email, village, houseNumber, street, country, countryCode, pincode, state, stateCode, district, districtCode, mandal,
        id, vndrOrg, vndrOrgName, vndrOrgCode, refUniqueId };
      this.props.putVocAddressUpdate(reqObj, (resObj) => {
        if (resObj.status == '200') {
          this.props.handleClose();
          this.props.vocAddressList();
          this.setState({ show: false });
        } else {
          this.setState({ isDisable: false, errorMessage: 'Address Update failed' });
        }
      });
    }
  }

  render() {
    const { locationName, contactName, contactMobCC, contactMobNumber, email, village, villagesList, houseNumber, street, landmark,
      countryCode, pincode, stateCode, districtCode, mandal, mandals, statesList, districtsList, coOrdinates, isDisable } = this.state
    return (
      <div>
        <form>
          <div className="row">
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label' >Location Name <span className="text-danger">*</span></label>
                <input type='text' className='form-control' placeholder='Location Name' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className="mb-3 col-md-4">
              <label for="inputFirstName" className="form-label">Contact Person <span className="text-danger">*</span></label>
              <input type="text" className="form-control" id="inputFirstName" placeholder="Full name" value={contactName} onChange={(e) => this.setState({ contactName: e.target.value, errorMessage: '' })} />
            </div>
            <div className='col-sm-4'>
              <div className='mb-3'>
                <label className='form-label'>Mobile Nmumber  <span className="text-danger">*</span></label>
                <div className='d-flex'>
                  <select className="form-control border-left-0" style={{ width: 'auto' }} value={contactMobCC} onChange={(e) => this.setState({ contactMobCC: e.target.value })}>
                    {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                  </select>
                  <input type='text' className='form-control' placeholder='Mobile Nmumber' value={contactMobNumber} onKeyPress={this.handleNumerical} onChange={(e) => this.setState({ contactMobNumber: e.target.value, errorMessage: '' })} maxLength='10' />
                </div>
              </div>
            </div>
            <div className="mb-3 col-md-4">
              <label for="inputEmail4" claHouse NumberssName="form-label">Email</label>
              <input type="email" className="form-control" value={email} id="inputEmail4" placeholder="Email" onChange={(e) => this.setState({ email: e.target.value })} />
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>House Number  <span className="text-danger">*</span></label>
                <input type='text' className='form-control' placeholder='House Number' value={houseNumber} onChange={(event) => this.setState({ houseNumber: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placmobCceholder'>
                <label className='form-label'>Street / Area  <span className="text-danger">*</span></label>
                <input type='text' className='form-control' placeholder='Street / Area' value={street} onChange={(event) => this.setState({ street: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Landmark</label>
                <input type='text' className='form-control' placeholder='Landmark' value={landmark} onChange={(event) => this.setState({ landmark: event.target.value })} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Country  <span className="text-danger">*</span></label>
                <select className='form-control' value={countryCode} onChange={this.countryChange}>
                  <option value=''>Select Country</option>
                  {Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Pincode  <span className="text-danger">*</span></label>
                <input type='text' className='form-control' maxLength='6' placeholder='Pincode' value={pincode} onChange={this.onChangeZip} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>State  <span className="text-danger">*</span></label>
                <select className='form-control' value={stateCode} onChange={this.handleStateChange}>
                  <option value=''>Select State</option>
                  {statesList.map((item, i) =>
                    <option key={i} value={item.stateCode}>{item.state}</option>
                  )}
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>District  <span className="text-danger">*</span></label>
                <select className='form-control' value={districtCode} onChange={this.cityChange}>
                  <option value=''>Select District</option>
                  {districtsList.map((item, i) =>
                    <option key={i} value={item.cityCode}>{item.city}</option>
                  )}
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Mandal  <span className="text-danger">*</span></label>
                <select className='form-control' value={mandal} onChange={this.mandalChange}>
                  <option value=''>Select</option>
                  {mandals.map((item, i) =>
                    <option key={i} value={item.value}>{item.value}</option>
                  )}
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Village / Area Locality  <span className="text-danger">*</span></label>
                <select className='form-control' value={village} onChange={(event) => this.setState({ village: event.target.value, errorMessage: '' })}>
                  <option value=''>Select</option>
                  {villagesList.map((item, i) =>
                    <option key={i} value={item.value}>{item.value}</option>
                  )}
                </select>
              </div>
            </div>
            <div className="mb-3 col-md-4">
              <label for="inputFirstName" className="form-label">Co Ordinates</label>
              <input type="text" className="form-control" id="inputFirstName" placeholder="coOrdinates" value={coOrdinates} onChange={(e) => this.setState({ coOrdinates: e.target.value, errorMessage: '' })} />
            </div>
          </div>
          <p className="text-danger">{this.state.errorMessage}</p>
          <button type="Submit" className="btn btn-primary" disabled={isDisable} onClick={this.handleUpdate}>Update</button>
        </form>
      </div>
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  putVocAddressUpdate: (body, cb) => dispatch(putVocAddressUpdate(body, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(MyAddressesEditComponent);
