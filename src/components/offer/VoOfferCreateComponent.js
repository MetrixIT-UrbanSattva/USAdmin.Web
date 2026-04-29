/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import moment from 'moment';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import { postOfferCreate } from '../../actions/offer/VoOffers';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';

import Countries from '../../../config/data/Countries.json';
import CountryStates from '../../../config/data/CountryStates.json';
import StateDistricts from '../../../config/data/StateDistricts.json';

class VoOfferCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      vndrOrgsList: [],
      vendorOrgId: '',
      voName: '',
      voCode: '',
      offerType: '',
      offerName: '',
      offerCode: '',
      offerAccess: '',
      offerAccName: '',
      country: '',
      countryCode: '',
      pincode: '',
      statesList: [],
      state: '',
      stateCode: '',
      districtsList: [],
      district: '',
      districtCode: '',
      status: '',
      offerStartDtStr: '',
      offerEndDtStr: '',
      offerMinPur: '',
      offerDiscount: '',
      offerMaxAmt: '',
      offerDesc: '',
      errMsg: ''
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
      } else {
        this.setState({ vndrOrgsList: [] });
      }
    });
  }

  handleVndrOrg = (e) => {
    const vendorOrgId = e.target.value;
    const { vndrOrgsList } = this.state;
    const voOrgList = vendorOrgId ? vndrOrgsList.filter((each) => each._id == vendorOrgId) : [{}];
    const voCode = voOrgList[0].voCode;
    const voName = voOrgList[0].voName;
    this.setState({ vendorOrgId, voName, voCode, errMsg: (vendorOrgId ? '' : 'Vendor Name is Required') });
  }

  onChangeCountry = async (e) => {
    const countryCode = e.target.value;
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    const statesList = CountryStates[e.target.value] || [];
    this.setState({ countryCode, statesList, country: countryData.label, errMsg: '' });
  }

  handleChangePincode = (e) => {
    const pincode = e.target.value;
    this.setState({ pincode, errMsg: '' });
  }

  handleChangeState = async (e) => {
    const stateCode = e.target.value;
    const stateData = this.state.statesList.find(item => item.stateCode == stateCode);
    const state = stateData.stateName;
    const districtsList = StateDistricts[stateCode] || [];
    this.setState({ stateCode, districtsList, state, errMsg: '' });
  }

  handleChangeDist = async (e) => {
    const districtCode = e.target.value;
    const districtData = this.state.districtsList.find(item => item.distCode == districtCode);
    const district = districtData.distName;
    this.setState({ districtCode, district, errMsg: '' });
  }

  handleOffervldn = () => {
    const { vendorOrgId, voName, voCode, offerType, offerName, offerCode, offerAccess, offerAccName, pincode, country, countryCode, state, stateCode, district, districtCode, status,
       offerStartDtStr, offerEndDtStr, offerMinPur, offerDiscount, offerMaxAmt, offerDesc } = this.state;
    if (!vendorOrgId) {
      this.setState({ errMsg: 'Vendor Name is Required' });
    } else if (!offerType) {
      this.setState({ errMsg: 'Select Offer Type is Required' });
    } else if (!offerName) {
      this.setState({ errMsg: 'Offer Name is Required' });
    } else if (!offerCode) {
      this.setState({ errMsg: 'OfferCode is Required' });
    } else if (!offerAccess) {
      this.setState({ errMsg: 'Offer Acess is Required' });
    } else if (!offerAccName) {
      this.setState({ errMsg: 'Offer Acess Name is Required' });
    } else if (!countryCode && (offerAccess == 'Pincode' || offerAccess == 'District' || offerAccess == 'State' || offerAccess == 'Country')) {
      this.setState({ errMsg: 'Country is Required' });
    } else if (!pincode && offerAccess == 'Pincode') {
      this.setState({ errMsg: 'Pincode is Required' });
    } else if (!stateCode && (offerAccess == 'District' || offerAccess == 'State')) {
      this.setState({ errMsg: 'State is Required' });
    } else if (!districtCode && offerAccess == 'District') {
      this.setState({ errMsg: 'District is Required' });
    } else if (!status) {
      this.setState({ errMsg: 'Status Is required' });
    } else if (!offerStartDtStr) {
      this.setState({ errMsg: 'Offer Start Date Is required' });
    } else if (!offerDiscount) {
      this.setState({ errMsg: 'Discount Offer is Required' });
    } else if (!offerDesc) {
      this.setState({ errMsg: 'Offer Description is Required' });
    } else {
      this.setState({ isDisable: true });
      const reqObj = {
        vendorOrgId, voName, voCode, offerType, offerName, offerCode, offerAccess, offerAccName, pincode, status, 
        offerStartDtStr: moment(offerStartDtStr).format('YYYY-MM-DD') , offerEndDtStr: offerEndDtStr ? moment(offerEndDtStr).format('YYYY-MM-DD') : '', offerMinPur, offerDiscount, offerMaxAmt, offerDesc,
        pincode, country, countryCode, state, stateCode, district, districtCode
      };
      this.props.postOfferCreate(reqObj, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.props.getOfferListData(1, this.props.rLmt, '');
          this.setState({ isDisable: false });
          this.props.handleClose();
        } else {
          this.setState({ isDisable: false, errMsg: 'Offer Creation Failed' });
        }
      });
    }
  }

  render() {
    const { vndrOrgsList, vendorOrgId, offerType, offerName, offerCode, offerAccess, offerAccName, pincode, countryCode, statesList, stateCode,
      districtCode, districtsList, status, offerStartDtStr, offerEndDtStr, offerMinPur, offerDiscount, offerMaxAmt, offerDesc, errMsg, isDisable } = this.state;
          return (
      <div className='wrapper'>
        <div className='main'>
          <main className='content'>
            <div className='container-fluid p-0'>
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
                    <label for='form-label' className='form-label'>Offer Type<span className='text-danger'>*</span></label>
                    <select className='form-control' id='districtName' value={offerType} onChange={(e) => this.setState({ offerType: e.target.value, errMsg: '' })}>
                      <option value=''>Select Offer</option>
                      <option value='New User'>New User</option>
                      <option value='General'>General</option>
                      <option value='Day'>Day</option>
                      <option value='Week'>Week</option>
                      <option value='Festive'>Festive</option>
                    </select>
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'> Offer Name <span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Offer Name' value={offerName} onChange={(e) => this.setState({ offerName: e.target.value, errMsg: '' })} />
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'> Offer Code<span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Offer Code' value={offerCode} onChange={(e) => this.setState({ offerCode: e.target.value, errMsg: '' })} />
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer Access Applied<span className='text-danger'>*</span></label>
                    <select className='form-control' id='districtName' value={offerAccess} onChange={(e) => this.setState({ offerAccess: e.target.value, errMsg: '' })}>
                      <option value=''>Select Offer</option>
                      <option value='All'>All</option>
                      <option value='Country'>Country</option>
                      <option value='Pincode'>Pincode</option>
                      <option value='State'>State</option>
                      <option value='District'>District</option>
                    </select>
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'> Offer Access Name<span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Applied Name' value={offerAccName} onChange={(e) => this.setState({ offerAccName: e.target.value, errMsg: '' })} />
                  </div>
                </div>
                {offerAccess == 'Pincode' || offerAccess == 'District' || offerAccess == 'State' || offerAccess == 'Country' ?
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Country <span className='text-danger'>*</span></label>
                      <select className='form-select form-select-md' value={countryCode} onChange={this.onChangeCountry}>
                        <option value=''>Select</option>
                        {Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
                      </select>
                    </div>
                  </div> : null}
                {offerAccess == 'Pincode' ?
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label for='form-label' className='form-label'>Pincode<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Pincode' maxLength='6' value={pincode} onChange={this.handleChangePincode} />
                    </div>
                  </div> : null}
                {offerAccess == 'District' || offerAccess == 'State' ?
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>State <span className='text-danger'>*</span></label>
                      <select className="form-select form-select-md" value={stateCode} onChange={this.handleChangeState}>
                        <option value=''>Select</option>
                        {statesList.map((data, i) => <option key={i} value={data.stateCode}>{data.stateName}</option>)}
                      </select>
                    </div>
                  </div> : null}
                {offerAccess == 'District' ?
                  <div className='col-sm-4'>
                    <div className='mb-3'>
                      <label className='form-label'>District <span className='text-danger'>*</span></label>
                      <select className='form-select form-select-md' value={districtCode} onChange={this.handleChangeDist}>
                        <option value=''>Select</option>
                        {districtsList.map((data, i) => <option key={i} value={data.distCode}>{data.distName}</option>)}
                      </select>
                    </div>
                  </div> : null}
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label className='form-label'>Status <span className='text-danger'>*</span></label>
                    <select className='form-select form-select-md' value={status}
                      onChange={(e) => this.setState({ status: e.target.value, errMsg: '' })}>
                      <option value=''>Select Status</option>
                      <option value='Active'>Active</option>
                      <option value='Inactive'>Inactive</option>
                    </select>
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer Start date<span className='text-danger'>*</span></label>
                      <DatePicker
                      placeholderText='dd/mm/yyyy'
                      selected={offerStartDtStr}
                      minDate= {new Date()}
                      onSelect={(date) => this.setState({ offerStartDtStr: date, errMsg: '' })}
                      value={offerStartDtStr ? moment(offerStartDtStr).format('MM/DD/YYYY') : null}
                      showYearDropdown
                      showMonthDropdown
                      className='form-control'
                    />
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer End date</label>
                    <DatePicker
                        selected={offerEndDtStr}
                        placeholderText='dd/mm/yyyy'
                        onSelect={(date) => this.setState({ offerEndDtStr: date, errMsg: '' })}
                        minDate= {new Date(offerStartDtStr)}
                        showYearDropdown
                        showMonthDropdown
                      /></div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer Min Purchese</label>
                    <input type='text' className='form-control' placeholder='Offer Min Purchese' maxLength='5' minLength='3' value={offerMinPur} onChange={(e) => this.setState({ offerMinPur: e.target.value, errMsg: '' })} />
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer Discount % <span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Offer Discount' maxLength='2' value={offerDiscount} onChange={(e) => this.setState({ offerDiscount: e.target.value, errMsg: '' })} />
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer Max Amount</label>
                    <input type='text' className='form-control' placeholder='Offer Max Amount' maxLength='5' minLength='3' value={offerMaxAmt} onChange={(e) => this.setState({ offerMaxAmt: e.target.value, errMsg: '' })} />
                  </div>
                </div>
                <div className='col-6'>
                  <div className='mb-3 error-placeholder'>
                    <label className='form-label'>Offer Description<span className='text-danger'>*</span></label>
                    <textarea className='form-control' name='validation-text' value={offerDesc} onChange={(e) => this.setState({ offerDesc: e.target.value, errMsg: '' })}></textarea>
                  </div>
                </div>
              </div>
              <span className='text-danger'>{errMsg}</span>
              <br />
              <button type='button' className='btn btn-outline-primary' disabled={isDisable} onClick={this.handleOffervldn}>Submit</button>
            </div>
          </main>
        </div>
      </div>
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  postOfferCreate: (body, cb) => dispatch(postOfferCreate(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VoOfferCreateComponent);