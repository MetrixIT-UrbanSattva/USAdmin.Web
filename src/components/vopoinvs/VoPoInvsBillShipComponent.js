/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { postWarehouseList } from '../../actions/vowh/VoWarehouseActions';


class VoPoInvsBillShipComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      placement: 'end',
      errorMsg: '',
      disabled: false,
      curntPgNum: 1,
      searchStr: '',
      rLmt: 10,
      rLimit: 10,
      pageLimit: 50,
    }
  }


  handleWareHouse = (value, key) => {
    if (key == 'billBranch') {
      const branchId = value;
      const branch = this.props.branchesList.find(data => data._id == branchId);
      const branchData = branch && branch._id ? branch : {}
      this.props.setData({ branchId, branchData, branchName: branchData.saka, branchcode: branchData.sCode ? branchData.sCode : '', errorMsg: '', warehouseAddress: '', warehouseId: '' });
      this.getWarehouseList(1, this.state.rLimit, this.state.searchStr, branchId, 'billWare');
    } else {
      const branchShipId = value;
      const branchShip = this.props.branchesList.find(data => data._id == branchShipId);
      const branchShipData = branchShip && branchShip._id ? branchShip : {}
      this.props.setData({ branchShipId, branchShipData, branchShipName: branchShipData.saka, branchShipcode: branchShipData.sCode ? branchShipData.sCode : '', errorMsg: '', warehouseShipAddress: '', warehouseShipId: '' });
      this.getWarehouseList(1, this.state.rLimit, this.state.searchStr, branchShipId);
    }
  }

  getWarehouseList = (actPgNum, rLimit, searchStr, id, key) => {
    if (key == 'billWare') {
      const reqBody = { actPgNum, rLimit, searchStr, id }
      this.props.postWarehouseList(reqBody, (resObj) => {
        if (resObj.status == '200') {
          const warehousesList = resObj.resData.result.warehousesList.filter(data => data.saka == id)
          this.props.setData({ warehousesList, warehousesCount: resObj.resData.result.warehousesCount })
        } else {
          this.props.setData({ warehousesList: [], warehousesCount: 0 })
        }
      });
    } else {
      const reqBody = { actPgNum, rLimit, searchStr, id }
      this.props.postWarehouseList(reqBody, (resObj) => {
        if (resObj.status == '200') {
          const warehousesShipList = resObj.resData.result.warehousesList.filter(data => data.saka == id)
          this.props.setData({ warehousesShipList, warehouseShipCount: resObj.resData.result.warehousesCount })
        } else {
          this.props.setData({ warehousesShipList: [], warehouseShipCount: 0 })
        }
      });
    }
  }

  handleWareHouseData = (value, key) => {
    if (key == 'billWarehouse') {
      const warehouseId = value;
      const warehouse = this.props.warehousesList.find(data => data._id == warehouseId);
      const warehouseData = warehouse && warehouse._id ? warehouse : {}
      if (!warehouseData.intiNum && !warehouseData.veedhi && !warehouseData.vuru && !warehouseData.mandal && !warehouseData.jilla && !warehouseData.pincode && !warehouseData.rastr) {
        this.props.setData({ warehouseAddress: '', errorMsg: '' })
      } else {
        const warehouseIntiNum = warehouseData.intiNum ? warehouseData.intiNum + ',' : ''
        const warehouseVeedhi = warehouseData.veedhi ? warehouseData.veedhi + ',' : ''
        const warehouseVuru = warehouseData.vuru ? warehouseData.vuru + ',' : ''
        const warehouseMandal = warehouseData.mandal ? warehouseData.mandal + ',' : ''
        const warehouseJilla = warehouseData.jilla ? warehouseData.jilla + ',' : ''
        const warehousePincode = warehouseData.pincode ? warehouseData.pincode + ',' : ''
        const warehouseRastr = warehouseData.rastr ? warehouseData.rastr + '.' : ''
        const warehouseAddress = warehouseIntiNum + warehouseVeedhi + warehouseVuru + warehouseMandal + warehouseJilla + warehousePincode + warehouseRastr
        this.props.setData({ warehouseAddress, errorMsg: '' })
      }
      this.props.setData({ warehouseData, warehouseId, warehouseName: warehouseData.giddangi, warehouseCode: warehouseData.gCode, errorMsg: '' })
    } else {
      const warehouseShipId = value;
      const warehouseShip = this.props.warehousesShipList.find(data => data._id == warehouseShipId);
      const warehouseShipData = warehouseShip && warehouseShip._id ? warehouseShip : {}
      if (!warehouseShipData.intiNum && !warehouseShipData.veedhi && !warehouseShipData.vuru && !warehouseShipData.mandal && !warehouseShipData.jilla && !warehouseShipData.pincode && !warehouseShipData.rastr) {
        this.props.setData({ warehouseShipAddress: '', errorMsg: '' })
      } else {
        const warehouseShipIntiNum = warehouseShipData.intiNum ? warehouseShipData.intiNum + ',' : ''
        const warehouseShipVeedhi = warehouseShipData.veedhi ? warehouseShipData.veedhi + ',' : ''
        const warehouseShipVuru = warehouseShipData.vuru ? warehouseShipData.vuru + ',' : ''
        const warehouseShipMandal = warehouseShipData.mandal ? warehouseShipData.mandal + ',' : ''
        const warehouseShipJilla = warehouseShipData.jilla ? warehouseShipData.jilla + ',' : ''
        const warehouseShipPincode = warehouseShipData.pincode ? warehouseShipData.pincode + ',' : ''
        const warehouseShipRastr = warehouseShipData.rastr ? warehouseShipData.rastr + '.' : ''
        const warehouseShipAddress = warehouseShipIntiNum + warehouseShipVeedhi + warehouseShipVuru + warehouseShipMandal + warehouseShipJilla + warehouseShipPincode + warehouseShipRastr
        this.props.setData({ warehouseShipAddress, errorMsg: '' })
      }
      this.props.setData({ warehouseShipData, warehouseShipId, warehouseShipName: warehouseShipData.giddangi, warehouseShipCode: warehouseShipData.gCode, errorMsg: '' })
    }
  }

  handleShipToAddress = (e) => {
    if (e.target.checked) {
      const branchShipId = this.props.branchId
      const branchShipName = this.props.branchName
      const branchShipcode = this.props.branchcode
      const warehouseShipAddress = this.props.warehouseAddress
      const warehouseShipId = this.props.warehouseId
      this.shipWareHousesData(branchShipId, warehouseShipId)
      this.props.setData({ branchShipcode, warehouseShipAddress, warehouseShipId, branchShipId, disabled: true, branchShipName })
    } else {
      this.props.setData({ disabled: false, branchShipId: '', branchShipName: '', branchShipcode: '', warehouseShipAddress: '', warehouseShipId: '' })
    }
  }
  shipWareHousesData = (value, warehouseShipId) => {
    const branchShipId = value;
    const branchShip = this.props.branchesList.find(data => data._id == branchShipId);
    const branchShipData = branchShip && branchShip._id ? branchShip : {}
    const reqBody = { actPgNum: 1, rLimit: this.state.rLimit, searchStr: this.state.searchStr, branchShipId }
    this.props.postWarehouseList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const resData = resObj.resData.result
        const warehousesShipList = resData.warehousesList.length > 0 && resData.warehousesList.filter(data => data.saka == branchShipId);
        const warehouseShipData = warehousesShipList.length > 0 ? warehousesShipList.find(data => data._id == warehouseShipId) : {};
        if (!warehouseShipData.intiNum && !warehouseShipData.veedhi && !warehouseShipData.vuru && !warehouseShipData.mandal && !warehouseShipData.jilla && !warehouseShipData.pincode && !warehouseShipData.rastr) {
          this.props.setData({ warehouseShipAddress: '', errorMsg: '' })
        } else {
          const warehouseShipIntiNum = warehouseShipData.intiNum ? warehouseShipData.intiNum + ',' : ''
          const warehouseShipVeedhi = warehouseShipData.veedhi ? warehouseShipData.veedhi + ',' : ''
          const warehouseShipVuru = warehouseShipData.vuru ? warehouseShipData.vuru + ',' : ''
          const warehouseShipMandal = warehouseShipData.mandal ? warehouseShipData.mandal + ',' : ''
          const warehouseShipJilla = warehouseShipData.jilla ? warehouseShipData.jilla + ',' : ''
          const warehouseShipPincode = warehouseShipData.pincode ? warehouseShipData.pincode + ',' : ''
          const warehouseShipRastr = warehouseShipData.rastr ? warehouseShipData.rastr + '.' : ''
          const warehouseShipAddress = warehouseShipIntiNum + warehouseShipVeedhi + warehouseShipVuru + warehouseShipMandal + warehouseShipJilla + warehouseShipPincode + warehouseShipRastr
          this.props.setData({ warehouseShipAddress, errorMsg: '' })
        }
        this.props.setData({ warehouseShipData, warehouseShipId, warehouseShipName: warehouseShipData.giddangi, warehouseShipCode: warehouseShipData.gCode, branchShipId, branchShipData, branchShipName: branchShipData.saka, branchShipcode: branchShipData.sCode, warehousesShipList, warehouseShipCount: resObj.resData.result.warehousesCount, errorMsg: '' })
      } else {
        this.props.setData({ branchShipId, branchShipData, branchShipName: branchShipData.saka, branchShipcode: branchShipData.sCode, warehousesShipList: [], warehouseShipCount: 0, errorMsg: '' })
      }
    });
  }

  render() {
    const { warehouseShipAddress, warehouseAddress, branchId, branchShipId, branchShipcode, branchcode, warehouseId, disabled, warehouseShipId, } = this.props

    return (
      <div>
        <div>
          <div className='row d-flex'>
            <div className='col-sm-6'>
              <h3>PO Bill To</h3>
              <div className='col-6'>
                <div className="mb-3">
                  <label className="form-label" >Branch Name<span className="text-danger">*</span></label>
                  <select className="form-select" value={branchId} onChange={(event) => { this.handleWareHouse(event.target.value, 'billBranch') }}>
                    <option value=''>Select Branch Name</option>
                    {this.props.branchesList && this.props.branchesList.map((data, i) => <option value={data._id}>{data.saka}</option>)}
                  </select>
                </div>
              </div>
              <div className='col-6'>
                <div className='mb-3'>
                  <label className='form-label'>Branch Code<span className='text-danger'>*</span></label>
                  <input type='text' className='form-control' name='validation-email' placeholder='Branch Code' value={branchcode} disabled />
                </div>
              </div>
              <div className='col-6'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Ware House<span className="text-danger">*</span></label>
                  <div className="mb-3 error-placeholder">
                    <select className="form-control" name="validation-select" value={warehouseId} onChange={(e) => { this.handleWareHouseData(e.target.value, 'billWarehouse') }}>
                      <option value=''>Select WareHouse.</option>
                      {this.props.warehousesList && this.props.warehousesList.map((data, i) => <option value={data._id}>{data.giddangi}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-3'>
                  <label className='form-label'>Ware House Address </label>
                  <textarea type='text' className='form-control' name='validation-email' placeholder='Ware House Address ' value={warehouseAddress} disabled />
                </div>
              </div>
            </div>
            <div className='col-sm-6'>
              <h3>PO Ship To</h3>
              <input type='checkbox' onChange={this.handleShipToAddress} /><label>Same as Bill To </label>
              <div className='col-6'>
                <div className="mb-3">
                  <label className="form-label" >Branch Name<span className="text-danger">*</span></label>
                  <select disabled={disabled} className="form-select" value={branchShipId} onChange={(event) => { this.handleWareHouse(event.target.value, 'shipBranch') }}>
                    <option value=''>Select Branch Name</option>
                    {this.props.branchesList && this.props.branchesList.map((data, i) => <option value={data._id}>{data.saka}</option>)}
                  </select>
                </div>
              </div>
              <div className='col-6'>
                <div className='mb-3'>
                  <label className='form-label'>Branch Code <span className='text-danger'>*</span></label>
                  <input type='text' className='form-control' name='validation-email' placeholder='Branch Code' value={branchShipcode} disabled />
                </div>
              </div>
              <div className='col-6'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Ware House<span className="text-danger">*</span></label>
                  <div className="mb-3 error-placeholder">
                    <select disabled={disabled} className="form-control" name="validation-select" value={warehouseShipId} onChange={(e) => { this.handleWareHouseData(e.target.value) }}>
                      <option value=''>Select WareHouse.</option>
                      {this.props.warehousesShipList && this.props.warehousesShipList.map((data, i) => <option value={data._id}>{data.giddangi}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className='col-6'>
                <div className='mb-3'>
                  <label className='form-label'>Ware House Address </label>
                  <textarea type='text' className='form-control' name='validation-email' placeholder='Ware House Address ' value={warehouseShipAddress} disabled />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => {
  return {
    postWarehouseList: (body, cb) => dispatch(postWarehouseList(body, cb)),
  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoPoInvsBillShipComponent);
