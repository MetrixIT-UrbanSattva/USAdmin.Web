/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import 'react-datepicker/dist/react-datepicker.css';

import { postOfferView, putOfferEdit } from '../../actions/offer/VoOffers';

import Countries from '../../../config/data/Countries.json';
import CountryStates from '../../../config/data/CountryStates.json';
import StateDistricts from '../../../config/data/StateDistricts.json';

class VoOfferEditComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      recordId: '',
      voName: '',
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
      errMsg: '',
      isDisable: false
    }
  }

  componentDidMount() {
    this.postOfferView(this.props.recordId);
  }
  postOfferView = () => {
    const reqBody = { recordId: this.props.recordId };
    this.props.postOfferView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const res = resObj.resData.result;
        const statesList = CountryStates[res.desamCode] || [];
        const districtsList = StateDistricts[res.rastrCode] || [];
        const resData = this.setData(res);
        this.setState({ ...resData, statesList, districtsList })
      }
      else {
        this.setState({ resData: {}, statesList: [], districtsList: [] })
      }
    })
  }

  setData = (resObj) => {
    const offerStartDtStr =  new Date(moment(resObj.osDtStr, 'YYYY-MM-DD'));
    const offerEndDtStr = resObj.oeDtStr ? new Date(moment(resObj.oeDtStr, 'YYYY-MM-DD')) : '';
    return {
      recordId: resObj._id,
      voName: resObj.voName,
      offerType: resObj.oType,
      offerName: resObj.oName,
      offerCode: resObj.oCode,
      offerAccess: resObj.oAccess,
      offerAccName: resObj.oaName,
      country: resObj.desam,
      countryCode: resObj.desamCode,
      pincode: resObj.pincode,
      state: resObj.rastr,
      stateCode: resObj.rastrCode,
      district: resObj.jilla,
      districtCode: resObj.jillaCode,
      offerStartDtStr,
      offerEndDtStr,
      offerMinPur: resObj.oMinPur,
      offerDiscount: resObj.oDisc,
      offerMaxAmt: resObj.oMaxAmt,
      offerDesc: resObj.oDesc,
      status: resObj.hoda,
    };
  }

  onChangeCountry = (e) => {
    const countryCode = e.target.value;
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    const statesList = CountryStates[e.target.value] || [];
    this.setState({ countryCode, statesList, country: countryData.label, errMsg: '' });
  }

  handleChangePincode = async (e) => {
    const pincode = e.target.value;
    this.setState({ pincode, errMsg: '' });
  }

  handleChangeState = async (e) => {
    const stateCode = e.target.value;
    const stateData = this.state.statesList.find(item => item.stateCode == stateCode);
    const state = stateData.stateName;
    const districtsList = StateDistricts[e.target.value] || [];
    this.setState({ stateCode, districtsList, state, errMsg: '' });
  }

  handleChangeDist = async (e) => {
    const districtCode = e.target.value;
    const districtData = this.state.districtsList.find(item => item.distCode == districtCode);
    const district = districtData.distName;
    this.setState({ districtCode, district, errMsg: '' });
  }

  handleOffervldn = () => {
    const { offerType, offerName, offerCode, offerAccess, offerAccName, pincode, country, countryCode, state, stateCode, district, districtCode, status, offerStartDtStr, offerEndDtStr, offerMinPur, offerDiscount, offerMaxAmt, offerDesc } = this.state;
    if (!offerType) {
      this.setState({ errMsg: 'Select Offer Type is Required' });
    } else if (!offerName) {
      this.setState({ errMsg: 'Offer Name is Required' });
    } else if (!offerCode) {
      this.setState({ errMsg: 'OfferCode is Required' });
    } else if (!offerAccess) {
      this.setState({ errMsg: 'Offer Select  is Required' });
    } else if (!offerAccName) {
      this.setState({ errMsg: 'Offer Access Name is Required' });
    } else if (!countryCode && (offerAccess == 'Pincode' || offerAccess == 'District' || offerAccess == 'State' || offerAccess == 'Country')) {
      this.setState({ errMsg: 'Offer Country is Required' });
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
      this.setState({ errMsg: 'Discount is Required' });
    } else if (!offerDesc) {
      this.setState({ errMsg: 'Description is Required' });
    } else {
      this.setState({ isDisable: true });
      const reqObj = {
        offerType, offerName, offerCode, offerAccess, offerAccName, pincode, status,  offerStartDtStr: moment(offerStartDtStr).format('YYYY-MM-DD') , offerEndDtStr: offerEndDtStr ? moment(offerEndDtStr).format('YYYY-MM-DD') : '', offerMinPur, offerDiscount, offerMaxAmt, offerDesc,
        pincode, country, countryCode, state, stateCode, district, districtCode, recordId: this.props.recordId
      };
      this.props.putOfferEdit(reqObj, (resObj) => {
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
    const { voName, offerType, offerName, offerCode, offerAccess, offerAccName, pincode, countryCode, statesList, stateCode,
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
                    <input type='text' readOnly={true} className='form-control' value={voName} />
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
                      selected={offerStartDtStr}
                      onSelect={(date) => this.setState({ offerStartDtStr: date, errMsg: '' })}
                      minDate={new Date(moment().format('YYYY-MM-DD'))}
                      dateFormat="yyyy/MM/dd"
                      value= {offerStartDtStr}
                      showYearDropdown
                      showMonthDropdown
                    />
                  </div>
                </div>
                <div className='col-sm-4'>
                  <div className='mb-3'>
                    <label for='form-label' className='form-label'>Offer End date</label>
                    <DatePicker
                      selected={offerEndDtStr}
                      onSelect={(date) => this.setState({ offerEndDtStr: date, errMsg: '' })}
                      minDate={new Date(moment().format('YYYY-MM-DD'))}
                      dateFormat="yyyy/MM/dd"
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
  putOfferEdit: (body, cb) => dispatch(putOfferEdit(body, cb)),
  postOfferView: (body, cb) => dispatch(postOfferView(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VoOfferEditComponent);
