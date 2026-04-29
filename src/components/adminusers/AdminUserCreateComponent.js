/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import moment from 'moment';

import MobCountryCodes from '../../../config/data/MobCountryCodes.json';
import Multiselect from 'multiselect-react-dropdown';
class AdminUserCreateComponent extends React.Component {
  render() {
    const { fullName, shortName, primaryType, primary, emailId, alternateEmail, mobCc, mobNmumber, altMobCc, altMobileNumber, userId, status, vndrOrgsList,
      userType, userRole, designation, dob, gender, showPassword, password, showConfirmPassword, confirmPassword, errorMessage, isDisable, checked, vendorOrgUsers
    } = this.props.state;
    const { handleNumerical, setStateData, handleUserCheck, handleUserCreate, handleSelect, handleRemove } = this.props;

    return (
      <div>
        <form id='validation-form'>
          <div className='row'>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Full Name <span className='text-danger'>*</span> </label>
                <input type='text' className='form-control' value={fullName} onChange={(e) => setStateData({ fullName: e.target.value, errorMessage: '' })} placeholder='Full Name' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Display Name <span className='text-danger'>*</span>
                </label>
                <input type='text' className='form-control' value={shortName} onChange={(e) => setStateData({ shortName: e.target.value, errorMessage: '' })} placeholder='Display Name' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Primary<span className='text-danger'>*</span> </label>
                <select className='form-control' value={primaryType} onChange={(e) => setStateData({ primaryType: e.target.value, primary: (e.target.value === 'Email' ? emailId : mobCc + mobNmumber), errorMessage: '' })} placeholder='Primary Type' >
                  <option value=''>Select</option>
                  <option value='Email'>Email</option>
                  <option value='Mobile'>Mobile</option>
                </select>
              </div>
            </div>

            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Email{primaryType === 'Email' && <span className='text-danger'>*</span>}</label>
                <input type='text' className='form-control' value={emailId} onChange={(e) => setStateData({ emailId: e.target.value, primary: (primaryType === 'Email' ? e.target.value : primary), errorMessage: '' })} placeholder='Email' maxLength='80' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Alternate Email</label>
                <input type='text' className='form-control' value={alternateEmail} onChange={(e) => setStateData({ alternateEmail: e.target.value })} placeholder='Alternate Email' maxLength='80' />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>User ID<span className='text-danger'>*</span></label>
                <input type='text' className='form-control' value={userId} onChange={(e) => setStateData({ userId: e.target.value, errorMessage: '' })} placeholder='User ID' />
              </div>
            </div>

            <div className='col-4'>
              <div className="comments_preview_sample">
                <div className="row">
                  <div className='col-sm-12'>
                    <div className='mb-3'>
                      <label htmlFor='form-label' className='form-label'> <input type="checkbox" onClick={handleUserCheck} /> Delivery Partner</label>
                      {checked ? <Multiselect
                        options={vndrOrgsList}
                        selectedValues={vendorOrgUsers}
                        onSelect={handleSelect}
                        onRemove={handleRemove}
                        displayValue='voName'
                        placeholder='Select vendors'
                      />
                        : null}
                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div className='col-sm-4'>
              <div className='mb-3'>
                <label className='form-label'>Mobile Nmumber{primaryType === 'Mobile' && <span className='text-danger'>*</span>}</label>
                <div className='d-flex'>
                  <select className="form-control border-left-0" style={{ width: 'auto' }} value={mobCc} onChange={(e) => this.setState({ mobCc: e.target.value })}>
                    {MobCountryCodes.map((mc, i) => <option key={i} value={mc}>{mc}</option>)}
                  </select>
                  <input type='text' className='form-control' placeholder='Mobile Nmumber' value={mobNmumber} onChange={(e) => setStateData({ mobNmumber: e.target.value, primary: (primaryType === 'Mobile' ? mobCc + e.target.value : primary), errorMessage: '' })} onKeyPress={handleNumerical} maxLength='10' />
                </div>
              </div>
            </div>
            <div className='col-sm-4'>
              <div className='mb-3'>
                <label className='form-label'>Alternate Mobile Nmumber</label>
                <div className='d-flex'>
                  <select className="form-control border-left-0" style={{ width: 'auto' }} value={altMobCc} onChange={(e) => this.setState({ altMobCc: e.target.value })}>
                    {MobCountryCodes.map((mc, i) => <option key={'alt' + i} value={mc}>{mc}</option>)}
                  </select>
                  <input type='text' className='form-control' placeholder='Alternate Mobile Nmumber' value={altMobileNumber} onChange={(e) => setStateData({ altMobileNumber: e.target.value })} onKeyPress={handleNumerical} maxLength='10' />
                </div>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Status <span className='text-danger'>*</span></label>
                <select className='form-control' value={status} onChange={(e) => setStateData({ status: e.target.value, errorMessage: '' })} placeholder='Status' >
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>User Type <span className='text-danger'>*</span> </label>
                <select className='form-control' value={userType} onChange={(e) => setStateData({ userType: e.target.value, errorMessage: '' })} placeholder='User Type' >
                  <option value=''>Select</option>
                  <option value='Accounting'>Accounting</option>
                  <option value='VC Support'>VC Support</option>
                  <option value='Vendor Support'>Vendor Support</option>
                  <option value='Vendor Onboarding'>Vendor Onboarding</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>User Role <span className='text-danger'>*</span> </label>
                <select className='form-control' value={userRole} onChange={(e) => setStateData({ userRole: e.target.value, errorMessage: '' })} placeholder='User Role' >
                  <option value=''>Select</option>
                  <option value='Admin'>Admin</option>
                  <option value='Manager'>Manager</option>
                  <option value='Lead'>Lead</option>
                  <option value='Executive'>Executive</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Designation </label>
                <input type='text' className='form-control' value={designation} onChange={(e) => setStateData({ designation: e.target.value })} placeholder='Designation' />
              </div>
            </div>

            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Date of Birth</label>
                <input type='date' className='form-control' value={dob} onChange={(e) => setStateData({ dob: e.target.value })} placeholder='Date of Birth' max={moment().format('YYYY-MM-DD')} />
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Gender</label>
                <select className='form-control' value={gender} onChange={(e) => setStateData({ gender: e.target.value })} placeholder='Gender' >
                  <option value=''>Select</option>
                  <option value='Male'>Male</option>
                  <option value='Female'>Female</option>
                </select>
              </div>
            </div>
            <div className='col-4'>
              <div className='form-group' style={{ position: 'relative' }}>
                <label className='form-label'> Password <span className='text-danger'>*</span></label>
                <input type={!showPassword ? 'password' : 'text'} className='form-control' placeholder='Password' maxLength='20' value={password} autoComplete='off' onChange={(e) => setStateData({ password: e.target.value, errorMessage: '' })} />
                <span onClick={() => setStateData({ showPassword: !showPassword })}>
                  {showPassword ?
                    <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} /> :
                    <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} />
                  }
                </span>
              </div>
            </div>
            <div className='col-4'>
              <div className='form-group' style={{ position: 'relative' }}>
                <label className='form-label'> Confirm Password <span className='text-danger'>*</span></label>
                <input type={!showConfirmPassword ? 'password' : 'text'} className='form-control' placeholder='Confirm Password' maxLength='20' value={confirmPassword} autoComplete='off' onChange={(e) => setStateData({ confirmPassword: e.target.value, errorMessage: '' })} />
                <span onClick={() => setStateData({ showConfirmPassword: !showConfirmPassword })}>
                  {showConfirmPassword ?
                    <i className='fa fa-eye-slash' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} /> :
                    <i className='fa fa-eye' style={{ position: 'absolute', right: 10, top: 34, zIndex: 9 }} />
                  }
                </span>
              </div>
            </div>
            <div className='col-4'>
              <div className='mb-3'>
                <label className='form-label'>Upload Image </label>
                <input type='file' className='form-control' placeholder='Upload Image' onChange={(e) => setStateData({ uploadImage: e.target.files[0] })} />
              </div>
            </div>
          </div>
          <div className='col-sm-12 text-center'>
            <p className='text-danger'>{errorMessage}</p>
            <button className='btn btn-primary' disabled={isDisable} onClick={handleUserCreate}>Create</button>
          </div>
        </form>
      </div>
    );
  }

}

export default AdminUserCreateComponent;
