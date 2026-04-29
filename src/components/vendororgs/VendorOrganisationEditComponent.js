/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import Countries from  '../../../config/data/Countries.json';
import MobCountryCodes from '../../../config/data/MobCountryCodes.json'

class VendorOrganisationEditComponent extends React.Component {
  render() {
    const { vendorType, organisationName, organisationCode, cinNumber, gstNumber, panNumber, contactPerson, mobileCountryCode, mobileNumber, alternateMobileNumber, altMobileCountryCode, emailId, alternateEmailId, status, pincode, statesList, houseNo, address, landMark, state, stateCode, district, districtCode, village, countryCode, districtsList, mandals, villagesList, mandal, errMsg } = this.props.state;
    const { onChangeCountry, handleChangePincode, handleChangeState, handleChangeDist,  handleChangeMandal, setStateData, onChangeVndrOrg, handleNumerical, onSubmit } = this.props;

    return (
      <div className='card shadow '>
        <main className="content">
          <div className="container-fluid p-0">
            <form id="validation-form">
            <div className='row' >
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorType' className='form-label'>Vendor Type <span className='text-danger'>*</span> </label>
                    <select className='form-select form-select-md' defaultValue={vendorType} onChange={(e) => setStateData({ vendorType: e.target.value, errMsg: '' })}>
                      <option value='Business'>Business</option>
                      <option value='Individual'>Individual</option>
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorName' className='form-label'>Vendor Name <span className='text-danger'>*</span> </label>
                    <input type='text' className='form-control' placeholder='Vendor Name' defaultValue={organisationName} onChange={(e) => onChangeVndrOrg(e)} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorCode' className='form-label'>Vendor Code <span className='text-danger'>*</span> </label>
                    <input type='text-uppercase' className='form-control' placeholder='Vendor Code' minLength='3' maxLength='6' value={organisationCode} onChange={(e) => { setStateData({ organisationCode: e.target.value.toUpperCase(), errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <label htmlFor='status' className='form-label'>Status <span className='text-danger'>*</span> </label>
                  <select className='form-select form-select-md' defaultValue={status} onChange={(e) => setStateData({ status: e.target.value, errMsg: '' })}>
                    <option value='Active'>Active</option>
                    <option value='Inactive'>InActive</option>
                  </select>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='cin number' className='form-label'>Cin Number</label>
                    <input type='text' className='form-control' placeholder='Cin Number' defaultValue={cinNumber} onChange={(e) => { setStateData({ cinNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='gst#' className='form-label'>Gst Number</label>
                    <input type='text' className='form-control' placeholder='Gst Number' defaultValue={gstNumber} onChange={(e) => { setStateData({ gstNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='pan#' className='form-label'>Pan Number</label>
                    <input type='text' className='form-control' placeholder='Pan Number' defaultValue={panNumber} onChange={(e) => { setStateData({ panNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='firstName' className='form-label'>Contact Person <span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Contact Person' defaultValue={contactPerson} onChange={(e) => { setStateData({ contactPerson: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <label htmlFor='txtMobile' className='form-label'>Mobile Number<span className='text-danger'>*</span> </label>
                  <div className='d-flex'>
                    <select className='col-2' defaultValue={mobileCountryCode} onChange={(e) => setStateData({ mobileCountryCode: e.target.value, errMsg: '' })}>
                      {MobCountryCodes.map((mob, i) =>
                        <option key={i} defaultValue={mob}>{mob}</option>
                      )}
                    </select>
                    <input type='text' className='form-control' placeholder='Mobile Number' maxLength='10' defaultValue={mobileNumber} onKeyPress={handleNumerical} onChange={(e) => { setStateData({ mobileNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <label htmlFor='altxtMobile' className='form-label'>Alternate Mobile Number</label>
                  <div className='d-flex'>
                    <select className='col-2' defaultValue={altMobileCountryCode} onChange={(e) => setStateData({ altMobileCountryCode: e.target.value, errMsg: '' })}>
                      {MobCountryCodes.map((mob, i) =>
                        <option key={i} defaultValue={mob}>{mob}</option>
                      )}
                    </select>
                    <input type='text' className='form-control' placeholder=' Alternate Mobile Number' maxLength='10' defaultValue={alternateMobileNumber} onKeyPress={handleNumerical} onChange={(e) => { setStateData({ alternateMobileNumber: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='emailId' className='form-label'>Email Id <span className='text-danger'>*</span></label>
                    <input type='text' className='form-control' placeholder='Email Id' defaultValue={emailId} onChange={(e) => { setStateData({ emailId: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='altEmail' className='form-label'>Alternate Email Id</label>
                    <input type='text' className='form-control' placeholder='Alternate Email Id' defaultValue={alternateEmailId} onChange={(e) => { setStateData({ alternateEmailId: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='house#' className='form-label'>House No</label>
                    <input type='text' className='form-control' placeholder='House No' defaultValue={houseNo} onChange={(e) => { setStateData({ houseNo: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='address' className='form-label'>Address</label>
                    <input type='text' className='form-control' placeholder='Address' defaultValue={address} onChange={(e) => { setStateData({ address: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='landmark' className='form-label'>Land Mark</label>
                    <input type='text' className='form-control' placeholder='Land Mark' defaultValue={landMark} onChange={(e) => { setStateData({ landMark: e.target.value, errMsg: '' }) }} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='vendorType' className='form-label'>Country</label>
                    <select className='form-select form-select-md' value={countryCode} onChange={onChangeCountry}>
                     <option value=''>Select</option>
                     {Countries.map((val, i) => <option key={val.code} value={val.code}>{val.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='zip' className='form-label'>PinCode/Zip</label>
                    <input type='text' className='form-control' placeholder='Picode/Zip' maxLength='6' value={pincode} onChange={handleChangePincode} />
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label htmlFor='state' className='form-label'>State</label>
                    <select className="form-select form-select-md" value={stateCode} onChange={handleChangeState}>
                      <option value=''>Select</option>
                      {statesList.map((data, i) => <option key={i} value={data.stateCode}>{data.state}</option>)}
                    </select>             
                    </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3'>
                    <label htmlFor='city' className='form-label'>City </label>
                    <select className='form-select form-select-md' value={districtCode} onChange={handleChangeDist}>
                      <option value=''>Select</option>
                      {districtsList.map((data, i) => <option key={i} value={data.cityCode}>{data.city}</option>)}
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3'>
                    <label htmlFor='mandal' className='form-label'>Mandal </label>
                    <select className='form-select form-select-md' value={mandal} onChange={handleChangeMandal}>
                      <option value=''>Select</option>
                      {mandals && mandals.map((data, i) => <option key={i} value={data.value}>{data.value}</option>)}
                    </select>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3'>
                    <label htmlFor='arealoc' className='form-label'>Village </label>
                    <select className='form-select form-select-md' value={village} onChange={(e) => setStateData({village: e.target.value, errMsg: ''})}>
                      <option value=''>Select</option>
                      {villagesList.map((data, i) => <option key={i} value={data.value}>{data.value}</option>)}
                    </select>
                  </div>
                </div>
                <div className='mb-3 text-center'>
                  <p className='text-danger'>{errMsg}</p>
                  <button className='btn btn-pill btn-success' onClick={onSubmit}>Update</button>
                </div>
              </div>
            </form>
          </div>
        </main>
      </div>
    );
  }
}

export default VendorOrganisationEditComponent;
