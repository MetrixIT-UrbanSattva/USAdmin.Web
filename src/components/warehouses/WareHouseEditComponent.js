/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData } from '../../hooks/AddressDependency';

import Countries from '../../../config/data/Countries.json';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { PutWarehouseEdit, PostWarehouseView, } from '../../actions/vowh/VoWarehouseActions';
import { GetVoBranchesList } from '../../actions/vendors/VoBranchesActions';

import MobCountryCodes from '../../../config/data/MobCountryCodes.json';

class WarehouseEditComponent extends Component {
  constructor(props) {
    super(props);
    const editData = this.props.editData;
    this.state = {
      vndrOrgsList: [],
      branchesList: [],
      statesList: [],
      districtsList: [],
      mandals: [],
      villagesList: [],
      vendorOrgId: "",
      voCode: "",
      voName: "",
      branchId: "",
      branchName: "",
      branchCode: "",
      branchGstNumber: "",
      branchMobNum: "",
      branchEmailId: "",
      whType: "",
      warehouse: "",
      whCode: "",
      contactPerson: "",
      mobCc: "",
      mobNumber: "",
      altMobCc: "",
      altMobNumber: "",
      emailId: "",
      altEmailId: "",
      locationName: "",
      address: "",
      landMark: "",
      houseNum: "",
      streetArea: "",
      village: "",
      mandal: "",
      district: "",
      districtCode: "",
      pincode: "",
      state: "",
      stateCode: "",
      country: "",
      countryCode: "",
      plusCode: "",
      status: "",
      errorMessage: "",
      successMsg: "",
      curntPgNum: 1,
      searchStr: '',
      rLmt: 10,
      id: editData._id,
      altMobCcNum: ""
    }
  }


  componentDidMount() {
    const id = this.state.id;
    const reqBody = { id }
    this.props.PostWarehouseView(reqBody, resObj => {
      if (resObj.status == '200') {
        const res = resObj.resData.result;
        const vendorOrgId = res.vndrOrg;
        const resData = this.setData(res);
        this.setLocationData(res);
        this.setState({ ...resData, vendorOrgId })
        this.getVndrOrgList();
      } else {
        this.setState({ wareHouseData: {} })
      }
    });
  }

  setData = (resObj) => {
    return {
      vendorOrgId: resObj.vndrOrg,
      voName: resObj.voName,
      voCode: resObj.voCode,
      branchMobNum: resObj.sMobCcNum,
      branchEmailId: resObj.sEmID,
      branchId: resObj.saka,
      branchName: resObj.sName,
      branchCode: resObj.sCode,
      warehouse: resObj.giddangi,
      whCode: resObj.gCode,
      sMobCcNum: resObj.sMobCcNum,
      whType: resObj.gType,
      contactPerson: resObj.cp,
      mobNumber: resObj.mobNum,
      mobCc: resObj.mobCc,
      altMobCc: resObj.altMobCc,
      altMobNumber: resObj.altMobNum,
      emailId: resObj.emID,
      altEmailId: resObj.altEmID,
      status: resObj.gHoda,
      locationName: resObj.lName,
      houseNum: resObj.intiNum,
      landMark: resObj.lmark,
      streetArea: resObj.veedhi,
      country: resObj.desam,
      state: resObj.rastr,
      district: resObj.jilla,
      countryCode: resObj.desamCode,
      pincode: resObj.pincode,
      stateCode: resObj.rastrCode,
      districtCode: resObj.jilla,
      mandal: resObj.mandal,
      village: resObj.vuru,
      altMobCcNum: resObj.altMobCcNum
    };
  }

  setLocationData = async (res) => {
    const data = await handlePincodeExistsData(res.pincode, res.desamCode, res.rastrCode, res.jilla, res.mandal);
    this.setState({ ...data });
  }

  getVndrOrgList = () => {
    const reqBody = { activePage: 1, pageLimit: 50, searchString: '' };
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList });
        this.getVndrBranList(1, this.state.rLmt, this.state.searchStr, this.state.vendorOrgId)
      } else {
        this.setState({ vndrOrgsList: [] });
      }
    });
  }

  getVndrBranList = (curntPgNum, rLmt, searchStr, vendorOrgId) => {
    const reqBody = { curntPgNum, rLmt, searchStr, vendorOrgId };
    this.props.GetVoBranchesList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        const branchesList = resObj.resData.result.branchesList.filter(data => data.vndrOrg == vendorOrgId);
        const branchData = branchesList.find(data => data.saka == this.state.branchName);
        this.setState({ branchesList, branchMobNum: branchData.mobNum, branchEmailId: branchData.emID, branchId: branchData._id, branchCode: branchData.sCode, branchGstNumber: branchData.sGstNum })
      } else {
        this.setState({ branchesList: [], branchMobNum: '', branchEmailId: '', branchId: '', branchCode: '', branchGstNumber: '' })
      }
    });
  }

  handleVndrDetails = (event) => {
    const vendorOrgId = event.target.value;
    const vndrData = this.state.vndrOrgsList.length > 0 ? this.state.vndrOrgsList.find(data => data._id == vendorOrgId) : {};
    if (vndrData._id) {
      this.setState({ vendorOrgId, voName: vndrData.voName, voCode: vndrData.voCode });
      this.getVndrBranList(1, this.state.rLmt, this.state.searchStr, vendorOrgId);
    } else {
      this.setState({ vendorOrgId, voName: '', voCode: '', branchesList: [], branchName: '', branchMobNum: '', branchEmailId: '', branchId: '', branchCode: '', branchGstNumber: '' });
      this.getVndrBranList(1, this.state.rLmt, this.state.searchStr, vendorOrgId);
    }
  }

  handleBranchList = (event) => {
    const branchName = event.target.value;
    const branchData = this.state.branchesList.length > 0 ? this.state.branchesList.find(data => data.saka == branchName) : {};
    if (branchData._id) {
      this.setState({ branchName, branchMobNum: branchData.mobNum, branchEmailId: branchData.emID, branchId: branchData._id, branchCode: branchData.sCode, branchGstNumber: branchData.sGstNum })
    } else {
      this.setState({ branchName, branchMobNum: '', branchEmailId: '', branchId: '', branchCode: '', branchGstNumber: '' })
    }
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
  handleUpdate = () => {
    const phRegex = /^\d{10}$/;
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[\.]{1}[a-zA-Z]{2,5}$/;
    const { vendorOrgId, voCode, voName, branchId, branchName, branchCode, branchGstNumber, branchMobNum, branchEmailId, whType, contactPerson, warehouse, whCode, mobCc, mobNumber, emailId,
      altMobCcNum, altMobCc, altMobNumber, altEmailId, locationName, address, landMark, houseNum, streetArea, village,
      mandal, district, districtCode, pincode, state, stateCode, country, countryCode, plusCode, status, id } = this.state
    if (!voName) {
      this.setState({ errorMessage: 'Vendor Organisation is required' })
    } else if (!branchName) {
      this.setState({ errorMessage: 'Branch Name is required' })
    } else if (!branchMobNum) {
      this.setState({ errorMessage: 'Mobile Number is required' })
    } else if (!branchEmailId) {
      this.setState({ errorMessage: 'Branch Email is required' })
    } else if (!whType) {
      this.setState({ errorMessage: 'Warehouse Type is required' })
    } else if (!warehouse) {
      this.setState({ errorMessage: 'Warehouse Name is required' })
    } else if (!whCode) {
      this.setState({ errorMessage: 'Warehouse Code is required' })
    } else if (!mobCc) {
      this.setState({ errorMessage: 'Mobile Code is required' })
    } else if (!mobNumber) {
      this.setState({ errorMessage: 'Mobile Number is required' })
    } else if (mobNumber && !phRegex.test(mobNumber)) {
      this.setState({ errorMessage: 'Invalid Phone Number' });
    } else if (altMobNumber && !phRegex.test(altMobNumber)) {
      this.setState({ errorMessage: 'Invalid Alternate Mobile Number' });
    } else if (altMobNumber === mobNumber) {
      this.setState({ errorMessage: 'Mobile Number & Alternate Mobile Number should not be same' });
    } else if (!emailId) {
      this.setState({ errorMessage: 'Email Id is required' })
    } else if (emailId && !emailValid.test(emailId)) {
      this.setState({ errorMessage: 'Invalid Email Id' });
    } else if (altEmailId && !emailValid.test(altEmailId)) {
      this.setState({ errorMessage: 'Invalid Alternate Email Id' });
    } else if (altEmailId === emailId) {
      this.setState({ errorMessage: 'Email Id & Invalid Alternate Email Id should not be same' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status is required' })
    } else {
      const reqBody = {
        vendorOrgId, voCode, voName, branchId, branchName, branchCode, branchGstNumber, branchMobNum, branchEmailId, whType, contactPerson, warehouse, whCode, mobCc, mobNumber, mobCcNum: mobCc + mobNumber, emailId,
        altMobCc, altMobNumber, altMobCcNum: altMobCc + altMobNumber, altEmailId, locationName, address, landMark, houseNum, streetArea, village,
        mandal, district, districtCode, pincode, state, stateCode, country, countryCode, plusCode, status, id
      }
      this.props.PutWarehouseEdit(reqBody, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.props.getWarehouseList(1, '', 10);
          this.props.handleClose();
        } else {
          this.setState({ errorMessage: 'Warehouse Update failed' })
        }
      })

    }
  }

  render() {
    const { vendorOrgId, statesList, districtsList, mandals, locationName, houseNum, landMark, streetArea, whType, contactPerson, villagesList, whCode, branchName, warehouse, status, mobNumber, mobCc, altMobCc, altMobNumber, emailId, altEmailId, countryCode, pincode,
      stateCode, districtCode, mandal, village, errorMessage } = this.state;

    return (
      <div>
        <form id="validation-form">
          <div className='row'>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Vendor Organization <span className="text-danger">*</span> </label>
                <select className="form-select" value={vendorOrgId} onChange={this.handleVndrDetails}>
                  <option value='' >Select</option>
                  {this.state.vndrOrgsList && this.state.vndrOrgsList.map((data, i) => <option value={data._id}>{data.voName}</option>)}
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label" >Branch Name<span className="text-danger">*</span></label>
                <select className="form-select" value={branchName} onChange={this.handleBranchList}>
                  <option value=''>Select Branch Name</option>
                  {this.state.branchesList && this.state.branchesList.map((data, i) => <option value={data.saka}>{data.saka}</option>)}
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label">Branch Mobile<span className="text-danger">*</span></label>
                <input type="text" className="form-control" placeholder='Branch Mobile' value={this.state.branchMobNum} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Branch Email<span className="text-danger">*</span></label>
                <input type="text" className="form-control" placeholder='Branch Email' value={this.state.branchEmailId} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label"  >Warehouse Type<span className="text-danger">*</span></label>
                <select className="form-select" value={whType} onChange={(event) => this.setState({ whType: event.target.value, errorMessage: '' })}>
                  <option value=''>Select Warehouse Type</option>
                  <option value='Stores'>Stores</option>
                  <option value='Warehouse'> Warehouse</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Warehouse Name<span className="text-danger">*</span></label>
                <input type="text" value={warehouse} className="form-control" placeholder='Warehouse Name' name="validation-email" onChange={(event) => this.setState({ warehouse: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Warehouse Code<span className="text-danger">*</span></label>
                <input type="text" value={whCode} className="form-control" placeholder='Warehouse Code' name="validation-email" onChange={(event) => this.setState({ whCode: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Warehouse Contact Person</label>
                <input type="text" value={contactPerson} className="form-control" placeholder='Warehouse Contact Person' name="validation-email" onChange={(event) => this.setState({ contactPerson: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label" > Mobile Number with code<span className="text-danger">*</span></label>
                <div className='d-flex'>
                  <select className='w-auto bg-light form-select' value={mobCc}
                    onChange={(e) => this.setState({ mobCc: e.target.value, errorMessage: '' })}>
                    {MobCountryCodes.map((mcc, i) => <option key={i} value={mcc}>{mcc}</option>)}
                  </select>
                  <input type='text' className='form-control' value={mobNumber}
                    onChange={(e) => this.setState({ mobNumber: e.target.value, errorMessage: '' })}
                    placeholder='Mobile Number with code' maxLength='10' />
                </div>
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label" > Alternate Mobile Number with code</label>
                <div className='d-flex'>
                  <select className='w-auto bg-light form-select' value={altMobCc}
                    onChange={(e) => this.setState({ altMobCc: e.target.value, errorMessage: '' })}>
                    {MobCountryCodes.map((mcc, i) => <option key={i} value={mcc}>{mcc}</option>)}
                  </select>
                  <input type='text' className='form-control' value={altMobNumber}
                    onChange={(e) => this.setState({ altMobNumber: e.target.value, errorMessage: '' })}
                    placeholder='Alternate Mobile Number with code' maxLength='10' />
                </div>
              </div>
            </div>
            <div className='col-sm-4'>
              <div className='mb-3'>
                <label className='form-label'>Email Id<span className='text-danger'>*</span></label>
                <input type='text' value={emailId} className='form-control' placeholder='Email Id'
                  onChange={(e) => this.setState({ emailId: e.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label">Alternative Email Id</label>
                <input type="text" value={altEmailId} className="form-control" placeholder='Alternate Email Id'
                  onChange={(event) => this.setState({ altEmailId: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3">
                <label className="form-label" >Status<span className="text-danger">*</span></label>
                <select className="form-select" value={status} onChange={(event) => this.setState({ status: event.target.value, errorMessage: '' })}>
                  <option value=''>Select Status</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>

                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Location Name</label>
                <input type="text" value={locationName} className="form-control" name="validation-email" placeholder="locationName" onChange={(event) => this.setState({ locationName: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">House No</label>
                <input type="text" value={houseNum} className="form-control" name="validation-email" placeholder="houseNo" onChange={(event) => this.setState({ houseNum: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Landmark</label>
                <input type="text" value={landMark} className="form-control" name="validation-email" placeholder="landMark" onChange={(event) => this.setState({ landMark: event.target.value, errorMessage: '' })} />
              </div>
            </div>
            <div className='col-4'>
              <div className="mb-3 error-placeholder">
                <label className="form-label">Street/Area</label>
                <input type="text" className="form-control" value={streetArea} name="validation-email" placeholder="streetArea" onChange={(event) => this.setState({ streetArea: event.target.value, errorMessage: '' })} />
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
                <select className='form-control' value={village} onChange={(event) => this.setState({ village: event.target.value, errorMessage: '' })}>
                  <option value=''>Select</option>
                  {villagesList.map((item, i) =>
                    <option key={i} value={item.value}>{item.value}</option>
                  )}
                </select>
              </div>
            </div>
          </div>
          <p className='text-primary'>{this.state.errorMessage}</p>
          <div className="col-12 text-center">
            <button type="button" onClick={this.handleUpdate}>Update</button>
          </div>
        </form >
      </div >
    )
  }
}
const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => {
  return {
    PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
    PutWarehouseEdit: (body, cb) => dispatch(PutWarehouseEdit(body, cb)),
    PostWarehouseView: (body, cb) => dispatch(PostWarehouseView(body, cb)),
    GetVoBranchesList: (body, cb) => dispatch(GetVoBranchesList(body, cb))
  };
};
export default connect(mapStateToProps, mapDistachToProps)(WarehouseEditComponent);