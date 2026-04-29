/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Multiselect from 'multiselect-react-dropdown';

class MonthBasketCreateComponent extends React.Component {
  render() {
    const { venOrgList, venItemsUnitsList, venOrg, bType, bName, items, status, Countries, countryValue, statesList, stateValue, districtList, cityValue, errorMessage } = this.props.state;
    const { handleVenOrg, handleChangeBasType, handleBasName, handleChangeStatus, handleSelect, handleRemove, countryCodeChange, stateCodeChange, cityCodeChange, handleUserCreate, handleClose } = this.props;
    return (
      <form id='validation-form'>
        <div className='row'>
          <div className='col-12'>
            <div className='card'>
              <div className='card-header'>
                <h5 className='card-title mb-0'>Basket Create Page</h5>
              </div>
              <div className='card-body'>
                <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                  <div className='card-body'>
                    <div className='row'>
                      <div className='col-sm-3'>
                        <div className='mb-3'>
                          <label className='form-label'>
                            Vendor Org<span className='text-danger'>*</span>
                          </label>
                          <select className='form-control' value={venOrg} onChange={handleVenOrg}>
                            <option value=''>Select</option>
                            {venOrgList.map((list, index) => {
                              return (
                                <option key={index} value={list._id} >{list.voName}</option>
                              )
                            })}
                          </select>
                        </div>
                      </div>
                      <div className='col-sm-3'>
                        <div className='mb-3'>
                          <label htmlFor='form-label' className='form-label'>
                            Basket Type
                            <span className='text-danger'>*</span>
                          </label>
                          <select className='form-control' value={bType} onChange={handleChangeBasType}>
                            <option value=''>Select Basket Type</option>
                            <option value='Default'>Default</option>
                            <option value='Country'>Country</option>
                            <option value='State'>State</option>
                            <option value='District'>District</option>
                          </select>
                        </div>
                      </div>
                      <div className='col-sm-3'>
                        <div className='mb-3'>
                          <label htmlFor='form-label' className='form-label'>
                            Basket Name
                            <span className='text-danger'>*</span>
                          </label>
                          <input type='text' value={bName} onChange={handleBasName} className='form-control' placeholder='Basket Name' maxLength='40' />
                        </div>
                      </div>
                      <div className='col-sm-3'>
                        <div className='mb-3'>
                          <label htmlFor='form-label' className='form-label'>
                            Status
                            <span className='text-danger'>*</span>
                          </label>
                          <select className='form-control' value={status} onChange={handleChangeStatus}>
                            <option value=''>Select</option>
                            <option value='Active'>Active</option>
                            <option value='Inactive'>Inactive</option>
                          </select>
                        </div>
                      </div>
                      <div className='row'>
                        <div className='col-sm-12'>
                          <div className='mb-3'>
                            <label htmlFor='form-label' className='form-label'>Items<span className='text-danger'>*</span></label>
                            <Multiselect
                              options={venItemsUnitsList}
                              selectedValues={items}
                              onSelect={handleSelect}
                              onRemove={handleRemove}
                              displayValue='itemName'
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row'>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Country {bType == 'Country' || bType == 'State' || bType == 'District' ? <span className='text-danger'>*</span> : null}</label>
                          <select className='form-select form-select-md' onChange={countryCodeChange} value={countryValue} disabled={!bType || bType == 'Default' || !bType == 'Country' ? true : false}>
                            <option value=''>Select Country</option>
                            {Countries.map((data, i) => {
                              return (
                                <option key={i} value={data.code}>
                                  {data.value}
                                </option>
                              )
                            }
                            )}
                          </select>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>State {bType == 'State' || bType == 'District' ? <span className='text-danger'>*</span> : null}</label>
                          <select className='form-select form-select-md' value={stateValue} onChange={stateCodeChange} disabled={!bType || bType == 'Default' || bType == 'Country' || !bType == 'State' ? true : false}>
                            <option value=''>Select State</option>
                            {statesList.map((data, i) => (
                              <option key={i} value={data.value}>
                                {data.stateName}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>District {bType == 'District' ? <span className='text-danger'>*</span> : null}</label>
                          <select className='form-select form-select-md' value={cityValue} onChange={cityCodeChange} disabled={!bType || bType == 'Default' || bType == 'Country' || bType == 'State' || !bType == 'District' ? true : false}>
                            <option value=''>Select District</option>
                            {districtList.map((data, i) => {
                              return (
                                <option key={i} value={data.value}>
                                  {data.label}
                                </option>
                              )
                            }
                            )}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className='col-sm-12 text-center'>
                      <p className='text-danger'>{errorMessage}</p>
                      <button className='btn btn-primary' onClick={handleUserCreate}>Create</button>
                      <button className='btn btn-danger m-3' onClick={handleClose}>Back</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    );
  }
}

export default MonthBasketCreateComponent;