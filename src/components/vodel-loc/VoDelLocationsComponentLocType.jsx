/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import Countries from '../../../config/data/Countries.json';

const VoDelLocationCreateComponentLoType = (props) => {
  const {locType, countryData, stateData, distictData, pincodeData, countryDataChange, stateDataChange, districtDataChange, pincodeDataChange, deleteCountryData, deleteStateData, deleteDistrictData, deletePincodeData} = props
  return (
    <>
      {locType === 'All Over Country' &&
        countryData.map((item, idx) => (
          <div className='row' key={item.index}>
            <div className='col-3'>
              <div className='mb-1 error-placeholder'>
                <label className='form-label'>Country <span className="text-danger">*</span></label>
                <select className='form-control' value={item.countryCode} onChange={(e) => countryDataChange('countryCode', item.index, e)}>
                  <option value=''>Select Country</option>
                  {Countries.map((value, i) => <option key={i} value={value.code}>{value.label}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-1 error-placeholder'>
                <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                <input type='text' value={item.locName} className='form-control' placeholder='Location Name' onChange={(e) => countryDataChange('locName', item.index, e)} />
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                <select value={item.status} onChange={(e) => countryDataChange('status', item.index, e)} className='form-control' >
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
            {idx != 0 && <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'></label>
                <button type='button' className='btn btn-sm btn-danger' onClick={(() => deleteCountryData(item))} ><i className='fa fa-trash' aria-hidden='true'></i></button>
              </div>
            </div>}
          </div>
        ))
      }
      {locType === 'All Over State' &&
        stateData.map((item, idx) => (
          <div className='row' key={item.index} >
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Country <span className="text-danger">*</span></label>
                <select className='form-control' value={item.countryCode} onChange={(e) => stateDataChange('countryCode', item.index, e)}>
                  <option value=''>Select Country</option>
                  {Countries.map((value, i) => <option key={i} value={value.code}>{value.label}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>State <span className="text-danger">*</span></label>
                <select className='form-control' value={item.stateCode} onChange={(e) => stateDataChange('stateCode', item.index, e)}>
                  <option value=''>Select State</option>
                  {item.states.map((stObj, i) => <option key={i} value={stObj.stateCode}>{stObj.stateName}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                <input type='text' value={item.locName} className='form-control' placeholder='Location Name' onChange={(e) => stateDataChange('locName', item.index, e)} />
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                <select value={item.status} onChange={(e) => stateDataChange('status', item.index, e)} className='form-control' name='validation-select'>
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
            {idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => deleteStateData(item))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>}
          </div>
        ))
      }
      {(locType === 'All Over District' || locType === 'All Over City') &&
        distictData.map((item, idx) => (
          <div className='row' key={item.index}>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Country <span className="text-danger">*</span></label>
                <select className='form-control' value={item.countryCode} onChange={(e) => districtDataChange('countryCode', item.index, e)}>
                  <option value=''>Select Country</option>
                  {Countries.map((value, i) => <option key={i} value={value.code}>{value.label}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>State <span className="text-danger">*</span></label>
                <select className='form-control' value={item.stateCode} onChange={(e) => districtDataChange('stateCode', item.index, e)}>
                  <option value=''>Select State</option>
                  {item.states.map((stObj, i) => <option key={i} value={stObj.stateCode}>{stObj.stateName}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>District <span className="text-danger">*</span></label>
                <select className='form-control' value={item.districtCode} onChange={(e) => districtDataChange('districtCode', item.index, e)}>
                  <option value=''>Select State</option>
                  {item.dists.map((dtObj, i) => <option key={i} value={dtObj.distCode}>{dtObj.distName}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-1 error-placeholder'>
                <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                <input type='text' value={item.locName} className='form-control' placeholder='Location Name' onChange={(e) => districtDataChange('locName', item.index, e)} />
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                <select value={item.status} onChange={(e) => districtDataChange('status', item.index, e)} className='form-control' >
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
            {idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => deleteDistrictData(item))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>}
          </div>
        ))
      }
      {(locType === 'All Over Zip' || locType === 'All Over Pincode') &&
        pincodeData.map((item, idx) => (
          <div className='row' key={item.index}>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Country <span className="text-danger">*</span></label>
                <select className='form-control' name='validation-select' value={item.countryCode} onChange={(e) => pincodeDataChange('countryCode', item.index, e)}  >
                  <option value=''>Select</option>
                  {Countries.map((value, i) => <option key={i} value={value.code}>{value.label}</option>)}
                </select>
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Pincode/Zip <span className="text-danger">*</span></label>
                <input type='text' className='form-control' maxLength='6' value={item.pincode} placeholder='Pincode' onChange={(e) => pincodeDataChange('pincode', item.index, e)} />
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                <input type='text' value={item.locName} className='form-control' placeholder='Location Name' onChange={(e) => pincodeDataChange('locName', item.index, e)} />
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                <select value={item.status} onChange={(e) => pincodeDataChange('status', item.index, e)} className='form-control' name='validation-select'>
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
            {idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => deletePincodeData(item))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>}
          </div>
      ))}
    </>
  )
}

export default VoDelLocationCreateComponentLoType;