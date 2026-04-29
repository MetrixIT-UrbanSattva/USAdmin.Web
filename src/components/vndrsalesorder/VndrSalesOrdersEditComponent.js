/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import { connect } from 'react-redux';

import { vndrSalesOrderEdit } from '../../actions/vndrsalesorder/VndrSalesOrderAction';

import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData } from '../../hooks/AddressDependency';
import Countries from '../../../config/data/Countries.json';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';


class VndrSalesOrdersEditComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      id: '',
      soGrpHoda: '',
      data: {},
      ordData: {},
      status: '',
      lName: '',
      pName: '',
      mobCc: '',
      mblNumber: '',
      email: '',
      hno: '',
      street: '',
      lmark: '',
      country: '',
      countryCode: '',
      pincode: '',
      state: '',
      stateCode: '',
      district: '',
      districtCode: '',
      mandal: '',
      village: '',
      errMsg: '',
      statesList: [],
      districtsList: [],
      mandals: [],
      villagesList: []
    }
  }
  componentDidMount = () => {
    const data = this.props.groupData;
    const ordData = this.grpData(data);
    const soGrpHoda = data.soGrpHoda;
    const id = data.soGrpCode;
    this.setLocationData(data);
    this.setState({
      id, data, soGrpHoda, ordData, lName: ordData.lName, pName: ordData.pName, mobCc: ordData.mobCc, mblNumber: ordData.mblNumber, email: ordData.email, hno: ordData.hno,
      street: ordData.street, landmark: ordData.landmark, country: ordData.country, pincode: ordData.pincode, state: ordData.state, district: ordData.district,
      mandal: ordData.mandal, village: ordData.village, countryCode: ordData.countryCode, stateCode: ordData.stateCode, districtCode: ordData.districtCode
    })
  }
  grpData = (data) => {
    const mobCode = data.sodl.mobCcNum.slice(0, 3);
    const mbleNumber = data.sodl.mobCcNum.slice(3, 13);
    return {
      lName: data.sodl && data.sodl.lName,
      pName: data.sodl && data.sodl.pName,
      mobCc: mobCode,
      mblNumber: mbleNumber,
      email: data.sodl && data.sodl.emID,
      hno: data.sodl && data.sodl.intiNum,
      street: data.sodl && data.sodl.veedhi,
      landmark: data.sodl && data.sodl.lmark,
      country: data.sodl && data.sodl.desam,
      pincode: data.sodl && data.sodl.pincode,
      state: data.sodl && data.sodl.rastr,
      district: data.sodl && data.sodl.jilla,
      mandal: data.sodl && data.sodl.mandal,
      village: data.sodl && data.sodl.vuru,
      countryCode: data.sodl && data.sodl.desamCode,
      stateCode: data.sodl && data.sodl.rastrCode,
      districtCode: data.sodl && data.sodl.jillaCode,

    }
  }

  setLocationData = async (res) => {
    const userData = res.sodl
    const data = await handlePincodeExistsData(userData.pincode, userData.desamCode, userData.rastrCode, userData.jilla, userData.mandal, userData.vuru);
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
      this.setState({ countryCode, country: countryData.label });
    }
  }

  onChangeZip = async (event) => {
    const data = await handlePincodeData(event.target.value, this.state.countryCode);
    this.setState({ ...data });
  }
  handleStateChange = async (event) => {
    const data = await handleStateData(event.target.value, this.state.statesList);
    this.setState({ ...data });
  }
  cityChange = async (event) => {
    const data = await handleDistrictData(event.target.value, this.state.districtsList);
    this.setState({ ...data });
  }
  mandalChange = async (event) => {
    const data = await handleMandalData(event.target.value, this.state.mandals);
    this.setState({ ...data });
  }

  errorMessage = () => {
    this.setState({ errMsg: '' })
  }

  handleUpdate = () => {
    const { id, soGrpHoda, lName, pName, email, mblNumber, mobCc, hno, street, landmark, country, pincode, state, district, mandal, village, countryCode,
      stateCode, districtCode } = this.state
    if (!soGrpHoda) {
      this.setState({ errMsg: "soGroupHoda is required" });
    } else if (!lName) {
      this.setState({ errMsg: "Location Name is required" });
    } else if (!pName) {
      this.setState({ errMsg: "Contact Person is required" });
    } else if (!mblNumber) {
      this.setState({ errMsg: "Mobile Number is required" });
    } else if (!hno) {
      this.setState({ errMsg: "House Number is required" });
    } else if (!street) {
      this.setState({ errMsg: "Street is required" });
    } else if (!landmark) {
      this.setState({ errMsg: "Land Mark is required" });
    } else if (!country) {
      this.setState({ errMsg: "Country is required" });
    } else if (!pincode) {
      this.setState({ errMsg: "Pincode is required" });
    } else if (!state) {
      this.setState({ errMsg: "state is required" });
    } else if (!district) {
      this.setState({ errMsg: "district is required" });
    } else if (!mandal) {
      this.setState({ errMsg: "Mandal is required" });
    } else if (!village) {
      this.setState({ errMsg: "village is required" });
    } else {
      const reqBody = {
        id, status: soGrpHoda, oldStatus: this.state.data.soGrpHoda,
        sodl: {
          lName: lName, pName: pName, mobCcNum: mobCc, mobCcNum: mblNumber, mobCcNum: mobCc + mblNumber, emID: email, intiNum: hno, veedhi: street, lmark: landmark, vuru: village, mandal: mandal, desam: country,
          jilla: district, rastr: state, pincode: pincode, desamCode: countryCode, rastrCode: stateCode, jillaCode: districtCode,
        }
      };
      this.props.vndrSalesOrderEdit(reqBody, (resObj) => {
        if (resObj.status == '200') {
          this.props.handleshow();
          this.props.handleApiCall();
          this.props.handleClose();
        }
      });
    }
  }

  render() {
    const { statesList, districtsList, mandals, villagesList, data, lName, pName, mobCc, mblNumber, email, hno, street, landmark, pincode,
      mandal, village, errMsg, countryCode, stateCode, districtCode } = this.state
    return (
      <div>
        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
          <div className='row mb-3'>
            <div className='col-sm-12 col-md-8'>
              <div className='col-50 mb-4' >
                <div className='row'>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Sales order Number </label>
                      <input type='text' className='form-control' value={data.soGrpCode} placeholder='Sales order Number' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Ordered At </label>
                      <input type='text' className='form-control' value={data.cDtStr} placeholder='Ordered At' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>SOI Item Count </label>
                      <input type='text' className='form-control' value={data.soiCount} placeholder='SOI Item Count' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Delivered Items Count </label>
                      <input type='text' className='form-control' value={data.doiCount} placeholder='SOI Item Count' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Rejected Items Count </label>
                      <input type='text' className='form-control' value={data.roiCount} placeholder='Rejected Items Count ' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Cancelled Items Count </label>
                      <input type='text' className='form-control' value={data.coiCount} placeholder='Cancelled Items Count' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Total Amount </label>
                      <input type='text' className='form-control' value={data.soTotalAmt} placeholder='Total Amount' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Discount Amount </label>
                      <input type='text' className='form-control' value={(data.soTotalAmt) - (data.soNetAmt)} placeholder='Discount Amount' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Net Amount </label>
                      <input type='text' className='form-control' value={data.soNetAmt} placeholder='Net Amount' disabled />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label htmlFor='vendorType' className='form-label'>Status </label>
                      <select className='form-select form-select-md' onChange={(e) => this.setState({ soGrpHoda: e.target.value, errMsg: '' })}>
                        <option value=''>{this.state.soGrpHoda}</option>
                        {this.state.soGrpHoda == "Confirmed" ? <option value='Shipped'>Packed</option> : ''}
                        {this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Confirmed" || this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Delivered" || this.state.soGrpHoda == "Cancelled" || this.state.soGrpHoda == "Rejected" ? <option value='Shipped'>Shipped</option> : ''}
                        {this.state.soGrpHoda == "Shipped" || this.state.soGrpHoda == "Confirmed" || this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Delivered" || this.state.soGrpHoda == "Cancelled" || this.state.soGrpHoda == "Rejected" ? <option value='Dispatched'>Dispatched</option> : ''}
                        {this.state.soGrpHoda == "Dispatched" || this.state.soGrpHoda == "Confirmed" || this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Shipped" || this.state.soGrpHoda == "Delivered" || this.state.soGrpHoda == "Cancelled" || this.state.soGrpHoda == "Rejected" ? <option value='On The Way'>On The Way</option> : ''}
                        {this.state.soGrpHoda == "Dispatched" || this.state.soGrpHoda == "On The Way" || this.state.soGrpHoda == "Confirmed" || this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Shipped" ? <option value='Delivered'>Delivered</option> : ''}
                        {this.state.soGrpHoda == "Dispatched" || this.state.soGrpHoda == "On The Way" || this.state.soGrpHoda == "Confirmed" || this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Shipped" || this.state.soGrpHoda == "Delivered" ? <option value='Rejected'>Rejected</option> : ''}
                        {this.state.soGrpHoda == "Dispatched" || this.state.soGrpHoda == "On The Way" || this.state.soGrpHoda == "Confirmed" || this.state.soGrpHoda == "Packed" || this.state.soGrpHoda == "Shipped" || this.state.soGrpHoda == "Delivered" ? <option value='Cancelled'>Cancelled</option> : ''}
                      </select>
                    </div>
                  </div>
                  <h4>Delivery Location</h4><br />
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Location Name<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={lName} placeholder='Location Name' onChange={(e) => this.setState({ lName: e.target.value, errMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Contact Person<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={pName} placeholder='Contact Person' onChange={(e) => this.setState({ pName: e.target.value, errMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Mobile # <span className='text-danger'>*</span></label>
                      <div className='d-flex w-auto'>
                        <select className='form-control border-left-0' style={{ width: 'auto' }} value={mobCc} onChange={(e) => this.setState({ mobCc: e.target.value })}>
                          {MobCountryCodes.map((mcc, i) =>
                            <option key={i} value={mcc}>{mcc}</option>
                          )}
                        </select>
                        <input type='text' className='form-control' maxLength='10' placeholder='Mobile Number' value={mblNumber} onChange={(e) => this.setState({ mblNumber: e.target.value, errorMessage: '' })} />
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Contact Email Id</label>
                      <input type='text' className='form-control' value={email} placeholder='Email Id' onChange={(e) => this.setState({ email: e.target.value, errMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>House no<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={hno} placeholder='House Number' onChange={(e) => this.setState({ hno: e.target.value, errMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Street<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={street} placeholder='Street No' onChange={(e) => this.setState({ street: e.target.value, errMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Landmark</label>
                      <input type='text' className='form-control' value={landmark} placeholder='Landmark' onChange={(e) => this.setState({ landmark: e.target.value, errMsg: '' })} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Country<span className='text-danger'>*</span></label>
                      <select className='form-control' value={countryCode} onChange={this.countryChange} >
                        <option value=''>Select</option>
                        {Countries.map((val, i) => <option key={val.countryCode} value={val.code}>{val.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Pincode<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' value={pincode} placeholder='Pincode' onChange={this.onChangeZip} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>State<span className='text-danger'>*</span></label>
                      <select className='form-control' value={stateCode} onChange={this.handleStateChange}>
                        <option value=''>Select</option>
                        {statesList.map((item, i) =>
                          <option key={i} value={item.stateCode}>{item.state}</option>
                        )}
                      </select>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>District<span className='text-danger'>*</span></label>
                      <select className='form-control' value={districtCode} onChange={this.cityChange}>
                        <option value=''>Select</option>
                        {districtsList.map((item, i) =>
                          <option key={i} value={item.cityCode}>{item.city}</option>
                        )}
                      </select>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Mandal<span className='text-danger'>*</span></label>
                      <select className='form-control' value={mandal} onChange={this.mandalChange}>
                        <option value=''>Select</option>
                        {mandals.map((item, i) =>
                          <option key={i} value={item.value}>{item.value}</option>
                        )}
                      </select>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Village<span className='text-danger'>*</span></label>
                      <select className='form-control' value={village} onChange={(event) => this.setState({ village: event.target.value })}>
                        <option value=''>Select</option>
                        {villagesList.map((item, i) =>
                          <option key={i} value={item.value}>{item.value}</option>
                        )}
                      </select>
                    </div>
                  </div>
                </div>
                <div>
                  <span className='text-danger'>{errMsg}</span>
                </div>
                <button className="btn btn-success m-2" onClick={this.handleUpdate} >Update</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  vndrSalesOrderEdit: (body, callback) => dispatch(vndrSalesOrderEdit(body, callback)),
});


export default connect(mapStateToProps, mapDistachToProps)(VndrSalesOrdersEditComponent);