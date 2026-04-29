/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Multiselect from 'multiselect-react-dropdown';
import { connect } from 'react-redux';

import Countries from '../../../config/data/Countries.json';
import CountryStates from '../../../config/data/CountryStates.json';
import StateDistricts from '../../../config/data/StateDistricts.json';
import { GetVoMonthBasketView } from '../../actions/mbaskets/MonthBasketsActions';

import { GetVoMonthBasketUpdate } from '../../actions/mbaskets/MonthBasketsActions';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { PostVndrOrgItemUnitsList } from '../../actions/vendorItems/VendorItemsActions';

class MonthBaskEditComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      venOrg: '',
      btSeq: '',
      bType: '',
      status: '',
      bName: '',
      venOrgList: [],
      venItemsUnitsList: [],
      items: [],
      statesList: [],
      countries: [],
      districtList: [],
      mBasData: {},
      voName: '',
      voCode: '',
      Countries,
      countryValue: '',
      country: '',
      stateValue: '',
      state: '',
      districtCode: '',
      district: '',
      errorMessage: ''
    };
  }

  componentDidMount = () => {
    const reqBody = { activePage: 1, pageLimit: 50, searchString: '' };
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ venOrgList: resObj.resData.VndrOrgList });
        this.getViewData()
      }
    });
  }

  setData = (resObj) => {
    return {
      venOrg: resObj.vndrOrg,
      fullName: resObj.pName,
      btSeq: resObj.btSeq,
      bType: resObj.bType,
      bName: resObj.bName,
      status: resObj.hoda,
      items: resObj.items,
      country: resObj.desam,
      countryValue: resObj.desamCode,
      itemsCount: resObj.itemsCount,
      state: resObj.rastr,
      stateValue: resObj.rastrCode,
      district: resObj.jilla,
      districtCode: resObj.jillaCode,
    };
  }

  getViewData = () => {
    const reqBody = { recordId: this.props.recordId }
    this.props.GetVoMonthBasketView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const mBaskData = resObj.resData.result;
        const statesList = CountryStates[mBaskData.desamCode] || [];
        const districtList = StateDistricts[mBaskData.rastrCode] || [];
        const mBasData = this.setData(mBaskData)
        const itemIds = mBasData.items;
        const { venOrgList } = this.state;
        const listIds = venOrgList.filter((each) => each._id == mBasData.venOrg);
        const voName = listIds[0].voName;
        const voCode = listIds[0].voCode;
        const reqObj = { crntPgNum: 1, pageLimit: 50, searchStr: '', vendorOrgId: mBasData.venOrg };
        this.props.PostVndrOrgItemUnitsList(reqObj, async (resObj) => {
          if (resObj && resObj.status == '200') {
            const venItems = resObj.resData.result;
            const venItemsUnitsList = await venItems.voItemUnitsListData.map(voItmUnitObj => ({ ...voItmUnitObj, itemName: voItmUnitObj.itemPeru + ' - ' + voItmUnitObj.units }));
            const items = venItemsUnitsList.filter(data => itemIds.includes(data._id))
            this.setState({ venItemsUnitsList, items, venOrg: mBasData.venOrg, voName, voCode, errorMessage: '' });
          } else {
            this.setState({ venItemsUnitsList: [], items: [], venOrg: mBasData.venOrg, voName, voCode, errorMessage: '' });
          }
        });
        this.setState({ ...mBasData, statesList, districtList });
      }
      else {
        this.setState({ mBasData: {}, statesList: [], districtList: [] });
      }
    });
  }

  handleChangeBasType = (event) => {
    const bType = event.target.value;
    if (bType === 'Default') {
      this.setState({ bType, btSeq: 7, bType, countryValue: '', stateValue: '', districtCode: '', errorMessage: '' });
    } else if (bType === 'Country') {
      this.setState({ bType, btSeq: 6, bType, stateValue: '', districtCode: '', errorMessage: '' });
    } else if (bType === 'State') {
      this.setState({ bType, btSeq: 4, bType, districtCode: '', errorMessage: '' });
    } else if (bType === 'District') {
      this.setState({ bType, btSeq: 3, bType, errorMessage: '' });
    } else {
      this.setState({ bType, errorMessage: 'Basket Type is Required' });
    }
  }

  handleBasName = (e) => this.setState({ bName: e.target.value, errorMessage: '' });
  handleChangeStatus = (event) => {
    const status = event.target.value;
    if (status == '') {
      this.setState({ status, errorMessage: 'Status is Required' });
    } else {
      this.setState({ status, errorMessage: '' });
    }
  }
  handleSelect = (selectedList) => this.setState({ items: selectedList });
  handleRemove = (selectedList) => this.setState({ items: selectedList });

  countryCodeChange = (event) => {
    let countryValue = event.target.value;
    let countries = Countries.filter((country) => country.code == countryValue);
    const country = countries[0].value;
    const statesList = CountryStates[countryValue] || [];
    this.setState({ statesList, countryValue, country, countries, errorMessage: '' })
  }
  stateCodeChange = (event) => {
    const stateValue = event.target.value;
    let states = this.state.statesList.filter((state) => state.value == stateValue);
    let state = states[0].label;
    const districtList = StateDistricts[stateValue] || [];
    this.setState({ districtList, stateValue, state, errorMessage: '' })
  }
  cityCodeChange = (event) => {
    const districtCode = event.target.value;
    const districts = this.state.districtList.filter((dist) => dist.value == districtCode);
    const district = districts[0].label;
    this.setState({ districtCode, district, errorMessage: '' });
  }

  handleBaskEdit = (event) => {
    event.preventDefault();
    if (!this.state.venOrg) {
      this.setState({ errorMessage: 'Vednor Org is Required' });
    } else if (!this.state.bType) {
      this.setState({ errorMessage: 'Basket Type is Required' });
    } else if (!this.state.bName) {
      this.setState({ errorMessage: 'Basket Name is Required' });
    } else if (!this.state.status) {
      this.setState({ errorMessage: 'Status  is Required' });
    } else if (this.state.items.length == 0) {
      this.setState({ errorMessage: 'Items are Required' });
    } else if (!this.state.countryValue && (this.state.bType == 'Country' || this.state.bType == 'State' || this.state.bType == 'District')) {
      this.setState({ errorMessage: 'Country is Required' });
    } else if ((this.state.bType == 'State' || this.state.bType == 'District') && !this.state.stateValue) {
      this.setState({ errorMessage: 'State is Required' });
    } else if (this.state.bType == 'District' && !this.state.districtCode) {
      this.setState({ errorMessage: 'District is Required' });
    } else {
      const reqObj = {
        recordId: this.props.recordId,
        vendorOrgId: this.state.venOrg,
        voName: this.state.voName,
        voCode: this.state.voCode,
        basketType: this.state.bType,
        basketTypeSeq: this.state.btSeq,
        basketName: this.state.bName,
        district: this.state.district,
        districtCode: this.state.districtCode,
        state: this.state.state,
        stateCode: this.state.stateValue,
        country: this.state.country,
        countryCode: this.state.countryValue,
        status: this.state.status,
        itemsCount: this.state.items.length,
        itemsIds: this.state.items
      };
      this.props.GetVoMonthBasketUpdate(reqObj, (resObj) => {
        if (resObj && resObj.status == '200') {
          this.props.handleBasketList(1, '', 10);
          setTimeout(() => {
            this.props.handleClose();
          }, 100);
        }
      });
    }
  };

  render() {
    const { venOrgList, venItemsUnitsList, venOrg, bType, bName, items, status, Countries, countryValue, statesList, stateValue, districtList, districtCode, errorMessage } = this.state;
    return (
      <form id='validation-form'>
        <div className='row'>
          <div className='col-12'>
            <div className='card'>
              <div className='card-header'>
                <h5 className='card-title mb-0'>Basket Edit Page</h5>
              </div>
              <div className='card-body'>
                <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                  <div className='card-body'>
                    <div className='row'>
                      <div className='col-sm-3'>
                        <div className='mb-3'>
                          <label className='form-label'>
                            Vednor Org<span className='text-danger'>*</span>
                          </label>
                          <select className='form-control' value={venOrg} onChange={this.handleVenOrg} disabled>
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
                          <select className='form-control' value={bType} onChange={this.handleChangeBasType}>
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
                          <input type='text' value={bName} onChange={this.handleBasName} className='form-control' placeholder='Basket Name' maxLength='40' />
                        </div>
                      </div>
                      <div className='col-sm-3'>
                        <div className='mb-3'>
                          <label htmlFor='form-label' className='form-label'>
                            Status
                            <span className='text-danger'>*</span>
                          </label>
                          <select className='form-control' value={status} onChange={this.handleChangeStatus}>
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
                              onSelect={this.handleSelect}
                              onRemove={this.handleRemove}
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
                          <select className='form-select form-select-md' onChange={this.countryCodeChange} value={countryValue} disabled={!bType || bType == 'Default' || !bType == 'Country' ? true : false}>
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
                          <select className='form-select form-select-md' value={stateValue} onChange={this.stateCodeChange} disabled={!bType || bType == 'Default' || bType == 'Country' || !bType == 'State' ? true : false}>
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
                          <select className='form-select form-select-md' value={districtCode} onChange={this.cityCodeChange} disabled={!bType || bType == 'Default' || bType == 'Country' || bType == 'State' || !bType == 'District' ? true : false}>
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
                      <button className='btn btn-primary' onClick={this.handleBaskEdit}>Update</button>
                      <button className='btn btn-danger m-3' onClick={this.props.handleClose}>Back</button>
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

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  GetVoMonthBasketUpdate: (body, cb) => dispatch(GetVoMonthBasketUpdate(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  PostVndrOrgItemUnitsList: (body, cb) => dispatch(PostVndrOrgItemUnitsList(body, cb)),
  GetVoMonthBasketView: (body, cb) => dispatch(GetVoMonthBasketView(body, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(MonthBaskEditComponent);
