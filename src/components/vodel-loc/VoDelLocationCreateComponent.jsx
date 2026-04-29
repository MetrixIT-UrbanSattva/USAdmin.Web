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
import StateDistricts from '../../../config/data/StateDistricts.json'
import { PostVoDeliveryLoCreate } from '../../actions/vodeliverylo/VoDeliveryLoActions';
import {handleAddLoc, validateCountryData, validateStateData, validateDistrictData, validatePincodeData} from '../../components/vodel-loc/VoDelLocCreateHooks'

import VoDelLocationCreateComponentLoType from './VoDelLocationsComponentLocType'

const locTypes = ['All Over Glob', 'All Over Country', 'All Over State', 'All Over District', 'All Over City', 'All Over Pincode', 'All Over Zip'];

class VoDeLocationCreateComponent extends React.Component {
  constructor(props) {
    super(props);
    const sData = { index: Math.random(), locName: '', country: '', countryCode: '', state: '', stateCode: '', status: '' };
    const dData = { index: Math.random(), locName: '', country: '', countryCode: '', state: '', stateCode: '', district: '', districtCode: '', status: '' };
    this.state = {
      locType: '',
      errMessage: '',
      locName: '',
      status: '',
      isDisable: false,
      countryData: [{ index: Math.random(), locName: '', country: '', countryCode: '', status: '' }],
      stateData: [{...sData, states: []}],
      sData: [sData],
      distictData: [{...dData, states: [], dists: []}],
      dData: [dData],
      pincodeData: [{ index: Math.random(), locName: '', country: '', countryCode: '', pincode: '', status: '' }],
      reqBody: {}
    };
  }

  handleLocType = (event) => {
    const locType = event.target.value;
    const reqBody = this.setLocsReqBody(locType);
    this.setState({ locType, reqBody, errMessage: '' });
  }

  setLocsReqBody = (locType) => {
    const { locName, status, countryData, sData, dData, pincodeData } = this.state;
    switch (locType) {
      case 'All Over Glob':
        return { locType, locs: [{ status, locName }] };
      case 'All Over Country':
        return { locType, locs: countryData };
      case 'All Over State':
        return { locType, locs: sData };
      case 'All Over District':
      case 'All Over City':
        return { locType, locs: dData };
      case 'All Over Zip':
      case 'All Over PinCode':
        return { locType, locs: pincodeData };
      default:
        return { locType, locs: [] };
    };
  }

  addLoc = async () => {
    const { locType, countryData, stateData, sData, distictData, dData, pincodeData } = this.state;
    await handleAddLoc(locType, countryData, stateData, sData, distictData, dData, pincodeData, resData => {
      this.setState({...resData});
    });
  } 

  locatonDataChange = (label, e) => {
    const value = e.target.value;
    let {locType, locName, status} = this.state;
    if (label === 'locName') {
      locName = value;
    } else if (label === 'status') {
      status = value;
    }
    this.setState({ reqBody: {locType, locs: [{locName, status}]}, locName, status, errMessage: '' });
  }

  countryDataChange = (label, index, e) => {
    const value = e.target.value;
    const countryVal = this.state.countryData.find(item => item.countryCode === value);
    if (countryVal && countryVal.country) {
      this.setState({ errMessage: 'Change Country Name' })
    } else {
      let { countryData, locType } = this.state;
      const cdIndex = countryData.findIndex(cd => cd.index === index);
      if (cdIndex > -1) {
        if (label === 'countryCode') {
          countryData[cdIndex][label] = value;
          const cntrData = value ? Countries.find(cntr => cntr.code === value) : {};
          countryData[cdIndex]['country'] = cntrData.value || '';
        } else {
          countryData[cdIndex][label] = value;
        }
        this.setState({ countryData, reqBody: { locType, locs: countryData }, errMessage: '' });
      }
    }
  }

  deleteCountryData = (val) => {
    const countryData = this.state.countryData.filter(cd => cd !== val);
    this.setState({ countryData, errMessage: '' });
  }

  stateDataChange = (label, index, e) => {
    const value = e.target.value;
    const stat1 = this.state.stateData.find(item => item.stateCode == value);
    if (stat1 && stat1.state) {
      this.setState({ errMessage: 'Change State Name' });
    } else {
    let {stateData, sData, locType} = this.state;
    const sdIndex = stateData.findIndex(sd => sd.index === index);
    if (label === 'countryCode') {
      stateData[sdIndex][label] = value;
      sData[sdIndex][label] = value;
      const cntrData = value ? Countries.find(cntr => cntr.code === value) : {};
      stateData[sdIndex]['country'] = cntrData.value || '';
      sData[sdIndex]['country'] = cntrData.value || '';
      stateData[sdIndex]['states'] = CountryStates[value] || [];
      stateData[sdIndex]['state'] = '';
      sData[sdIndex]['state'] = '';
      stateData[sdIndex]['stateCode'] = '';
      sData[sdIndex]['stateCode'] = '';
    } else if (label === 'stateCode') {
      stateData[sdIndex][label] = value;
      sData[sdIndex][label] = value;
      const stData = value ? stateData[sdIndex].states.find(st => st.stateCode === value) : {};
      stateData[sdIndex]['state'] = stData.stateName || '';
      sData[sdIndex]['state'] = stData.stateName || '';
    } else {
      stateData[sdIndex][label] = value;
      sData[sdIndex][label] = value;
    }
      this.setState({ stateData, sData, reqBody: {locType, locs: sData }, errMessage: '' });
}
  }

  deleteStateData = (val) => {
    let {locType} = this.state;
    const stateData = this.state.stateData.filter(r => r !== val);
    const sData = this.state.sData.filter(r => r.index !== val.index);
    this.setState({ stateData, sData, reqBody: {locType, locs: sData}, errMessage: '' })
  }

  districtDataChange = (label, index, e) => {
    const value = e.target.value;
    const distVal = this.state.distictData.find(item => item.districtCode === value);
    if (distVal && distVal.district) {
      this.setState({ errMessage: 'Change District Name' });
    } else {
      let { distictData, dData, locType } = this.state;
      const ddIndex = distictData.findIndex(dd => dd.index === index);
      if (label === 'countryCode') {
        distictData[ddIndex][label] = value;
        dData[ddIndex][label] = value;
        const cntrData = value ? Countries.find(cntr => cntr.code === value) : {};
        distictData[ddIndex]['country'] = cntrData.value || '';
        dData[ddIndex]['country'] = cntrData.value || '';
        distictData[ddIndex]['states'] = CountryStates[value] || [];
        distictData[ddIndex]['state'] = '';
        dData[ddIndex]['state'] = '';
        distictData[ddIndex]['stateCode'] = '';
        dData[ddIndex]['stateCode'] = '';
      } else if (label === 'stateCode') {
        distictData[ddIndex][label] = value;
        dData[ddIndex][label] = value;
        const stData = value ? distictData[ddIndex].states.find(st => st.stateCode === value) : {};
        distictData[ddIndex]['state'] = stData.stateName || '';
        dData[ddIndex]['state'] = stData.stateName || '';
        distictData[ddIndex]['dists'] = StateDistricts[value] || [];
        distictData[ddIndex]['district'] = '';
        dData[ddIndex]['district'] = '';
        distictData[ddIndex]['districtCode'] = '';
        dData[ddIndex]['districtCode'] = '';
      } else if (label === 'districtCode') {
        distictData[ddIndex][label] = value;
        dData[ddIndex][label] = value;
        const dtData = value ? distictData[ddIndex].dists.find(dt => dt.distCode == value) : {};
        distictData[ddIndex]['district'] = dtData.distName || '';
        dData[ddIndex]['district'] = dtData.distName || '';
      } else {
        distictData[ddIndex][label] = value;
        dData[ddIndex][label] = value;
      }
      this.setState({ distictData, dData, reqBody: { locType, locs: dData }, errMessage: '' });
    }
  }

  deleteDistrictData = (val) => {
    let {locType} = this.state;
    const distictData = this.state.distictData.filter(r => r !== val);
    const dData = this.state.dData.filter(r => r.index !== val.index);
    this.setState({ distictData, dData, reqBody: {locType, locs: dData}, errMessage: '' });
  }

  pincodeDataChange = (label, index, e) => {
    const value = e.target.value;
    const pincodeVal = this.state.pincodeData.find(item => item.pincode === value);
    if (pincodeVal && pincodeVal.pincode) {
      this.setState({ errMessage: 'Change Pincode Value' })
    } else {
      let { pincodeData, locType } = this.state;
      const pdIndex = pincodeData.findIndex(pd => pd.index === index);
      if (label === 'countryCode') {
        pincodeData[pdIndex][label] = value;
        const cntrData = value ? Countries.find(cntr => cntr.code === value) : {};
        pincodeData[pdIndex]['country'] = cntrData.value || '';
      } else {
        pincodeData[pdIndex][label] = value;
      }
      this.setState({ pincodeData, reqBody: { locType, locs: pincodeData }, errMessage: '' });
    }
  }

  deletePincodeData = (val) => {
    const pincodeData = this.state.pincodeData.filter(r => r !== val);
    this.setState({ pincodeData, errMessage: '' });
  }

  handleValidations = (cb) => {
    const {locType, locName, status ,countryData, stateData, distictData, pincodeData} = this.state;
    switch (locType) {
      case 'All Over Glob':
        if(!locName) {
          cb({flag: false, errMsg: 'Location Name is required'});
        } else if(!status) {
          cb({flag: false, errMsg: 'Status is required'});
        } else {
          cb({flag: true});
        }
      break;
      case 'All Over Country':
        validateCountryData(countryData, cdVal => {
          cb(cdVal);
        });
      break;
      case 'All Over State':
        validateStateData(stateData, sdVal => {
          cb(sdVal);
        });
      break;
      case 'All Over District':
      case 'All Over City':
        validateDistrictData(distictData, ddVal => {
          cb(ddVal);
        });
      break;
      case 'All Over Zip':
      case 'All Over Pincode':
        validatePincodeData(pincodeData, pdVal => {
          cb(pdVal);
        });
      break;
    };
  }

  handleCreate = () => {
    const {locType, reqBody} = this.state;
    if(!locType) {
      this.setState({ errMessage: 'Location Type is required' });
    } else {
      this.handleValidations(vr => {
        if(!vr.flag) {
          this.setState({ errMessage: vr.errMsg });
        } else {
          this.setState({ isDisable: true });
          const {vo} = this.props;
          const payLoad = {...reqBody, vndrOrg: vo.voId, voName: vo.voName, voCode: vo.voCode};
          this.props.PostVoDeliveryLoCreate(payLoad, (resObj) => {
            if (resObj && resObj.status == '200') {
              this.setState({ isDisable: false });
              this.props.handleClose();
              this.props.getVoDeliveryLoList(1, this.props.rLmt, '');
            } else {
              this.setState({ isDisable: false, errMessage: 'Branch creation failed' });
            }
          });
        }
      });
    }
  }

  render() {
    const { locType, status, countryData, locName, stateData, errMessage, isDisable, distictData, pincodeData } = this.state;
    const { vo } = this.props;   
    return (
      <div>
        <div className='row'>
          <div className='col-3'>
            <div className='error-placeholder'>
              <label className='form-label'>Vendor: {vo.voName}</label>
            </div>
            <div className='error-placeholder'>
              <label className='form-label'>Vendor Code: {vo.voCode}</label>
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3 error-placeholder'>
              <label className='form-label'>Location Type <span className="text-danger">*</span></label>
              <select value={locType} className='form-control' name='validation-select' onChange={this.handleLocType} >
                <option value=''> -- Select -- </option>
                {locTypes.map((loc, i) => <option key={i} value={loc}>{loc}</option>)}
              </select>
            </div>
          </div>
        </div>
        {locType === 'All Over Glob' &&
          <div className='row'>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Name <span className="text-danger">*</span></label>
                <input type='text' className='form-control' value={locName} onChange = {(e) => this.locatonDataChange('locName', e)} placeholder='Location Name' />
              </div>
            </div>
            <div className='col-3'>
              <div className='mb-3 error-placeholder'>
                <label className='form-label'>Location Status <span className="text-danger">*</span></label>
                <select value={status}  onChange = {(e) => this.locatonDataChange('status', e)} className='form-control'>
                  <option value=''>Select</option>
                  <option value='Active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
            </div>
          </div>
        }
        <VoDelLocationCreateComponentLoType locType={locType} countryData={countryData} stateData={stateData} distictData={distictData} pincodeData={pincodeData} countryDataChange={this.countryDataChange} stateDataChange={this.stateDataChange} districtDataChange={this.districtDataChange} pincodeDataChange={this.pincodeDataChange} deleteCountryData={this.deleteCountryData} deleteStateData={this.deleteStateData} deleteDistrictData={this.deleteDistrictData} deletePincodeData={this.deletePincodeData}/>
        {locType !== '' && locType !== 'All Over Glob' &&
        <div className='mb-3'>
          <a onClick={this.addLoc} className='btn btn-primary mt-3'>
            <i className='fas fa-plus'></i>
          </a>
        </div>}
        <div className='mb-3 d-flex flex-column align-items-center'>
          <p className='text-danger'>{errMessage}</p>
          <button className='btn btn-primary mt-3' disabled={isDisable} onClick={this.handleCreate}>Create </button>
        </div>
      </div>
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostVoDeliveryLoCreate: (body, cb) => dispatch(PostVoDeliveryLoCreate(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VoDeLocationCreateComponent);
