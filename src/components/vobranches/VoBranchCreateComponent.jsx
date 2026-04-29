/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 **/

import React from 'react';
import { connect } from 'react-redux';

import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { PostVoBranchCreate } from '../../actions/vendors/VoBranchesActions';
import {handlePincodeData, handleStateData, handleDistrictData, handleMandalData} from '../../hooks/AddressDependency';
import Countries from '../../../config/data/Countries.json';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json';

class VoBranchCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      vndrOrgsList: [],
      vendorOrgId: '',
      vendorOrgName: '',
      vendorOrgCode: '',
      branchName: '',
      branchCode: '',
      branchStatus: '',
      branchGstNumber: '',
      contactPerson: '',
      mobCc: '+91',
      mobNumber: '',
      altMobCc: '+91',
      altMobNumber: '',
      emailId: '',
      altEmailId: '',
      locationName: '',
      houseNumber: '',
      streetArea: '',
      landmark: '',
      country: '',
      countryCode: '',
      pincode: '',
      state: '',
      stateCode: '',
      statesList: [],
      district: '',
      districtCode: '',
      districtsList: [],
      mandal: '',
      mandals: [],
      village: '',
      villagesList: [],
      errorMessage: '',
      isDisable: false
    };
  }

  componentDidMount() {
    this.getVndrOrgList();
  }
  getVndrOrgList = () => {
    const reqBody = { activePage: 1, pageLimit: 50, searchString: '' };
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList });
      }
    });
  }
  setVendor = (event) => {
    const vendorOrgId = event.target.value;
    if(vendorOrgId) {
      const vendors = this.state.vndrOrgsList.filter((each) => each._id == vendorOrgId);
      this.setState({ vendorOrgId, vendorOrgName: vendors[0].voName, vendorOrgCode: vendors[0].voCode, errorMessage: '' });
    } else {
      this.setState({ vendorOrgId, vendorOrgName: '', vendorOrgCode: '', errorMessage: 'Vendor is required' });
    }
  }

  countryChange = async (event) => {
    const countryCode = event.target.value;
    const {pincode} = this.state;
    const countryData = countryCode ? Countries.find(data => data.code === countryCode) : {};
    if(countryCode && pincode.length) {
      const data = await handlePincodeData(pincode, countryCode);
      this.setState({...data, countryCode, country: countryData.label});
    } else {
      this.setState({countryCode, country: countryData.label});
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
    this.setState({ ...data })
  }
  mandalChange = async (event) => {
    const data = await handleMandalData(event.target.value, this.state.mandals);
    this.setState({ ...data });
  }

  handleCreate = () => {
    const { vendorOrgId, vendorOrgName, vendorOrgCode, branchStatus, branchName, branchCode, branchGstNumber, contactPerson, mobCc, mobNumber,
      altMobNumber, emailId, altEmailId, locationName, landmark, houseNumber, streetArea, country, countryCode, pincode, state,
      stateCode, district, districtCode, mandal, village } = this.state;
    const altMobCc = altMobNumber ? this.state.altMobCc : '';

    const phRegex = /^\d{10}$/;
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    if (!vendorOrgId) {
      this.setState({ errorMessage: 'Vednor is Required' });
    } else if (!branchName) {
      this.setState({ errorMessage: 'Branch Name is Required' });
    } else if (!branchCode) {
      this.setState({ errorMessage: 'Branch Code is Required' });
    } else if (!branchStatus) {
      this.setState({ errorMessage: 'Branch Status is Required' });
    } else if (!phRegex.test(mobNumber)) {
      this.setState({ errorMessage: 'Invalid Mobile Number' });
    } else if (altMobNumber && !phRegex.test(altMobNumber)) {
      this.setState({ errorMessage: 'Invalid Alternate Mobile Number' });
    } else if (mobNumber === altMobNumber) {
      this.setState({ errorMessage: 'Mobile Number & Alternate Mobile Number should not be same' });
    } else if (!emailValid.test(emailId)) {
      this.setState({ errorMessage: 'Invalid Email ID' });
    } else if (altEmailId && !emailValid.test(altEmailId)) {
      this.setState({ errorMessage: 'Invalid Alternate Email ID' });
    } else if (emailId === altEmailId) {
      this.setState({ errorMessage: 'Email ID & Alternate Email ID should not be same' });
    } else {
      this.setState({isDisable: true});
      const reqObj = {
        vndrOrg: vendorOrgId,
        voName: vendorOrgName,
        voCode: vendorOrgCode,
        sHoda: branchStatus,
        saka: branchName,
        sCode: branchCode,
        emID: emailId,
        sGstNum: branchGstNumber,
        cp: contactPerson,
        mobCc: mobCc,
        mobNum: mobNumber,
        mobCcNum: mobCc + mobNumber,
        altMobCc: altMobCc,
        altMobNum: altMobNumber,
        altMobCcNum: altMobCc + altMobNumber,
        altEmailId: altEmailId,
        lName: locationName,
        lmark: landmark,
        intiNum: houseNumber,
        veedhi: streetArea,
        pincode:pincode,
        desam:country,
        desamCode:countryCode,
        rastr:state,
        rastrCode:stateCode,
        jilla:district,
        jillaCode:districtCode,
        mandal:mandal,
        vuru:village,
      };
      this.props.PostVoBranchCreate(reqObj, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.setState({isDisable: false});
          this.props.getVndrBraList(1, this.props.rLmt, '');
            this.props.handleClose();
        } else {
          this.setState({ isDisable: false, errorMessage: 'Branch creation failed' });
        }
      });
    }
  }

  render() {
    const { vendorOrgId, vndrOrgsList, statesList, districtsList, mandals, villagesList, branchStatus, branchName, branchCode, branchGstNumber,
      contactPerson, mobNumber, mobCc, altMobCc, altMobNumber, emailId, altEmailId, locationName, landmark, houseNumber, streetArea, countryCode, pincode,
      stateCode, districtCode, mandal, village, errorMessage, isDisable } = this.state;
    return (
      <form id='validation-form'>
        <div className='row'>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Vender<span className='text-danger'>*</span></label>
                <select className='form-control' value={vendorOrgId} onChange={this.setVendor}>
                  <option value=''>Select Vendor</option>
                  {vndrOrgsList.map((voObj, i) =>
                    <option key={voObj._id} value={voObj._id}>{voObj.voName}</option>
                  )}
                </select>
              </div>
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Branch Name <span className='text-danger'>*</span></label>
              <input type='text' className='form-control' placeholder='Branch Name' value={branchName} onChange={(event) => this.setState({ branchName: event.target.value, errorMessage: '' })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Branch Code <span className='text-danger'>*</span> </label>
              <input type='text' className='form-control' placeholder='Branch Code' value={branchCode} onChange={(event) => this.setState({ branchCode: event.target.value, errorMessage: '' })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Branch Status <span className='text-danger'>*</span></label>
                <select className='form-control' value={branchStatus} onChange={(event) => this.setState({ branchStatus: event.target.value, errorMessage: '' })}>
                  <option value=''>Select Status</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Branch - GST Number </label>
              <input type='text' className='form-control' placeholder='Branch - GST Number' value={branchGstNumber} onChange={(event) => this.setState({ branchGstNumber: event.target.value })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Branch - Contact Person </label>
              <input type='text' className='form-control' placeholder='Branch - Contact Person' maxLength='60' value={contactPerson} onChange={(event) => this.setState({ contactPerson: event.target.value })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3'>
              <label className='form-label'>Mobile # <span className='text-danger'>*</span></label>
              <div className='d-flex w-auto'>
                <select className='form-control border-left-0' style={{ width: 'auto' }} value={mobCc} onChange={(event) => this.setState({ mobCc: event.target.value })}>
                  {MobCountryCodes.map((mcc, i) =>
                    <option key={i} value={mcc}>{mcc}</option>
                  )}
                </select>
                <input type='text' className='form-control' maxLength='10' placeholder='Mobile Number' value={mobNumber} onChange={(event) => this.setState({ mobNumber: event.target.value, errorMessage: '' })} />
              </div>
            </div>
          </div>

          <div className='col-sm-4'>
            <div className='mb-3'>
              <label className='form-label'>Alternate Mobile # </label>
              <div className='d-flex'>
                <select className='form-control border-left-0' style={{ width: 'auto' }} value={altMobCc} onChange={(e) => this.setState({ altMobCc: e.target.value })}>
                  {MobCountryCodes.map((mcc, i) =>
                    <option key={i} value={mcc}>{mcc}</option>
                  )}
                </select>
                <input type='text' className='form-control' placeholder='Alternate Mobile Number' maxLength='10' value={altMobNumber} onChange={(e) => this.setState({ altMobNumber: e.target.value })} />
              </div>
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Contact Email ID <span className='text-danger'>*</span> </label>
              <input type='email' className='form-control' placeholder='Contact Email ID' value={emailId} onChange={(event) => this.setState({ emailId: event.target.value, errorMessage: '' })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Contact Alternate Email ID </label>
              <input type='email' className='form-control' placeholder='Contact Alternate Email ID' value={altEmailId} onChange={(event) => this.setState({ altEmailId: event.target.value })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Location Name</label>
              <input type='text' className='form-control' placeholder='Location Name' value={locationName} onChange={(event) => this.setState({ locationName: event.target.value })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>House Number</label>
              <input type='text' className='form-control' placeholder='House Number' value={houseNumber} onChange={(event) => this.setState({ houseNumber: event.target.value })} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Street / Area</label>
              <input type='text' className='form-control' placeholder='Street / Area' value={streetArea} onChange={(event) => this.setState({ streetArea: event.target.value })} />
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
              <label className='form-label'>Country</label>
              <select className='form-control' value={countryCode} onChange={this.countryChange}>
                <option value=''>Select Country</option>
                {Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
              </select>
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Pincode</label>
              <input type='text' className='form-control' placeholder='Pincode' value={pincode} onChange={this.onChangeZip} />
            </div>
          </div>
          <div className='col-4'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>State</label>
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
              <label className='form-label'>District</label>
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
              <label className='form-label'>Mandal</label>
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
              <label className='form-label'>Village / Area Locality</label>
              <select className='form-control' value={village} onChange={(event) => this.setState({ village: event.target.value })}>
                <option value=''>Select</option>
                {villagesList.map((item, i) =>
                  <option key={i} value={item.value}>{item.value}</option>
                )}
              </select>
            </div>
          </div>
        </div>
        <div className='mb-3 d-flex flex-column align-items-center'>
          <p className='text-danger'>{errorMessage}</p>
          <button className='btn btn-primary mt-3' disabled={isDisable} onClick={this.handleCreate}> Create </button>
        </div>
      </form>
    )
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostVoBranchCreate: (body, cb) => dispatch(PostVoBranchCreate(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VoBranchCreateComponent);
