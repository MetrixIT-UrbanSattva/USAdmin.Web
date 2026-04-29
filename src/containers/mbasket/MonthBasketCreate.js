/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';

import Countries from '../../../config/data/Countries.json';
import CountryStates from '../../../config/data/CountryStates.json';
import StateDistricts from '../../../config/data/StateDistricts.json';
import { MonthBasketCreateComponent } from '../../components/mbasket';
import { PostVoMonthBasketCreate } from '../../actions/mbaskets/MonthBasketsActions';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { PostVndrOrgItemUnitsList } from '../../actions/vendorItems/VendorItemsActions';

class MonthBasketCreate extends React.Component {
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
      voName: '',
      voCode: '',
      Countries,
      countryValue: '',
      country: '',
      stateValue: '',
      state: '',
      cityValue: '',
      district: '',
      errorMessage: ''
    };
  }

  componentDidMount = () => {
    const reqBody = { activePage: 1, pageLimit: 50, searchString: '' };
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ venOrgList: resObj.resData.VndrOrgList });
      }
    });
  }

  handleVenOrg = async (event) => {
    const venOrg = event.target.value;
    const { venOrgList } = this.state;
    const listIds = venOrgList.filter((each) => each._id == venOrg);
    const voName = listIds[0].voName;
    const voCode = listIds[0].voCode;
    const reqObj = { crntPgNum: 1, pageLimit: 50, searchStr: '', vendorOrgId: venOrg };
    this.props.PostVndrOrgItemUnitsList(reqObj, async (resObj) => {
      if (resObj && resObj.status == '200') {
        const venItems = resObj.resData.result;
        const venItemsUnitsList = await venItems.voItemUnitsListData.map(voItmUnitObj => ({ ...voItmUnitObj, itemName: voItmUnitObj.itemPeru + ' - ' + voItmUnitObj.units }));
        this.setState({ venItemsUnitsList, items: [], venOrg, voName, voCode, errorMessage: '' });
      } else {
        this.setState({ venItemsUnitsList: [], items: [], venOrg, voName, voCode, errorMessage: '' });
      }
    });
  }

  handleChangeBasType = (event) => {
    const bType = event.target.value;
    if (bType === 'Default') {
      this.setState({ bType, btSeq: 7, bType, countryValue: '', stateValue: '', cityValue: '', errorMessage: '' });
    } else if (bType === 'Country') {
      this.setState({ bType, btSeq: 6, bType, stateValue: '', cityValue: '', errorMessage: '' });
    } else if (bType === 'State') {
      this.setState({ bType, btSeq: 4, bType, cityValue: '', errorMessage: '' });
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
    const cityValue = event.target.value;
    const districts = this.state.districtList.filter((dist) => dist.value == cityValue);
    const district = districts[0].label;
    this.setState({ cityValue, district, errorMessage: '' });
  }

  handleUserCreate = (event) => {
    const { venOrg, voName, voCode, bType, btSeq, bName, district, status, items, country, state, countryValue, stateValue, cityValue } = this.state;
    event.preventDefault();
    if (!venOrg) {
      this.setState({ errorMessage: 'Vednor Org is Required' });
    } else if (!bType) {
      this.setState({ errorMessage: 'Basket Type is Required' });
    } else if (!bName) {
      this.setState({ errorMessage: 'Basket Name is Required' });
    } else if (!status) {
      this.setState({ errorMessage: 'Status  is Required' });
    } else if (items.length == 0) {
      this.setState({ errorMessage: 'Items are Required' });
    } else if (!countryValue && (bType == 'Country' || bType == 'State' || bType == 'District')) {
      this.setState({ errorMessage: 'Country is Required' });
    } else if ((bType == 'State' || bType == 'District') && !stateValue) {
      this.setState({ errorMessage: 'State is Required' });
    } else if (bType == 'District' && !cityValue) {
      this.setState({ errorMessage: 'District is Required' });
    } else {
      const reqObj = {
        vendorOrgId: venOrg,
        voName: voName,
        voCode: voCode,
        basketType: bType,
        basketTypeSeq: btSeq,
        basketName: bName,
        district: district,
        districtCode: cityValue,
        state: state,
        stateCode: stateValue,
        country: country,
        countryCode: countryValue,
        status: status,
        itemsCount: items.length,
        itemsIds: items
      };
      this.props.PostVoMonthBasketCreate(reqObj, (resObj) => {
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
    return <MonthBasketCreateComponent state={this.state}
      handleUserCreate={this.handleUserCreate}
      cityCodeChange={this.cityCodeChange}
      stateCodeChange={this.stateCodeChange}
      countryCodeChange={this.countryCodeChange}
      handleRemove={this.handleRemove}
      handleSelect={this.handleSelect}
      handleChangeStatus={this.handleChangeStatus}
      handleChangeBasType={this.handleChangeBasType}
      handleBasName={this.handleBasName}
      handleVenOrg={this.handleVenOrg}
    />;
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostVoMonthBasketCreate: (body, cb) => dispatch(PostVoMonthBasketCreate(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  PostVndrOrgItemUnitsList: (body, cb) => dispatch(PostVndrOrgItemUnitsList(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(MonthBasketCreate);
