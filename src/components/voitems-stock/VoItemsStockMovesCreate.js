/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { GetVoBranchesList } from '../../actions/vendors/VoBranchesActions';
import { postWarehouseList } from '../../actions/vowh/VoWarehouseActions';
import { PostVndrItemsStockMoveCreate } from '../../actions/voitems-stock/VoItemsStockActions';


class VoItemsStockMovesCreate extends Component {
  constructor(props) {
    const stockData = props.stockData
    super(props);
    this.state = {
      placement: 'end',
      branchesList: [],
      warehousesList: [],
      branchNewData: {},
      warehouseNewData: {},
      stockFromData: stockData,
      errorMsg: '',
      branchId: '',
      branchName: '',
      warehouseId:'',
      warehouseName: '',
      curntPgNum: 1,
      searchStr: '',
      rLmt: 10,
      rLimit: 10,
      item: stockData.itemPeru,
      vndrOrg: stockData.vndrOrg,
      pageLimit: 50,
      actualPhysicalQty: stockData.iappQty,
      availableDQty: stockData.idQty,
      physicalQty: 0,
      damageQty: 0,
      voName: stockData.voName
    }
  }
  componentDidMount() {
    this.handleBranchAndItems()
  }
  handleBranchAndItems = () => {
    const { stockData } = this.props
    const vndrOrg = stockData.vndrOrg
    this.getVndrBranList(1, this.state.rLmt, this.state.searchStr, vndrOrg);
  }
  getVndrBranList = (curntPgNum, rLmt, searchStr, vndrOrg) => {
    const reqBody = { curntPgNum, rLmt, searchStr, vndrOrg };
    this.props.GetVoBranchesList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        const branchesList = resObj.resData.result.branchesList.filter(data => data.vndrOrg == vndrOrg);
        this.setState({  branchesList });
      } else {
        this.setState({  branchesList: [] });
      }
    });
  }
  handleWareHouse = (event) => {
    const branchId = event.target.value;
    const branchNew = this.state.branchesList.find(data => data._id == branchId);
    const branchNewData = branchNew && branchNew._id ? branchNew : {}
    this.setState({ branchId, branchNewData, branchName: branchNewData.saka,  errorMsg: '' });
    this.getWarehouseList(1, this.state.rLimit, this.state.searchStr, branchId);
  }
  getWarehouseList = (actPgNum, rLimit, searchStr, branchId) => {
    const reqBody = { actPgNum, rLimit, searchStr, branchId }
    this.props.postWarehouseList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const warehousesList = resObj.resData.result.warehousesList.filter(data => data.saka == branchId)
        this.setState({ warehousesList, warehousesCount: resObj.resData.result.warehousesCount })
      } else {
        this.setState({ warehousesList: [], warehousesCount: 0 })
      }
    });
  }
  handleWareHouseData = (event) => {
    if (event.target.value == this.props.stockData.giddangi) {
      this.setState({ errorMsg: 'Select Another Ware House', warehouseId: ''});
    } else {
      const warehouseId = event.target.value
      const warehouseNew = this.state.warehousesList.find(data => data._id == warehouseId);
      const warehouseNewData = warehouseNew && warehouseNew._id ? warehouseNew : {}
      this.setState({ warehouseNewData, warehouseId, warehouseName: warehouseNewData.giddangi, errorMsg: ''})
    }  
  }

  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }

  handleMove = () => {
    const { vndrOrg, branchName, branchcode, warehouseName, stockFromData, branchNewData, warehouseNewData, actualPhysicalQty, availableDQty, physicalQty, damageQty, item } = this.state
    if (!branchName) {
      this.setState({ errorMsg: "Branch is required" });
    } else if (!warehouseName) {
      this.setState({ errorMsg: "Ware House is required" });
    } else if (!physicalQty) {
      this.setState({ errorMsg: "Physical Qty is required" });
    } else if (physicalQty > actualPhysicalQty) {
      this.setState({ errorMsg: "Physical Qty is more than Available Physical Qty" });
    } else if (damageQty > availableDQty) {
      this.setState({ errorMsg: " Damaged Qty is more than  Available Damaged Qty" });
    } else {
      const reqBody = { vndrOrg, branchName, branchcode, warehouseName, stockFromData, branchNewData, warehouseNewData, physicalQty, damageQty, item }
      this.props.PostVndrItemsStockMoveCreate(reqBody, (resObj) => {
        if (resObj.status == '200') {
          this.props.itemsStockList(1, this.props.rLmt, '')
          setTimeout(() => {
            this.props.handleClose();
          }, 100);
        } else {
          setTimeout(() => {
            this.setState({ errorMsg: "Move Failed" })
          }, 100);
        }
      });
    }
  }
  render() {
    const { branchId, warehouseId, physicalQty, damageQty } = this.state
    return (
      <div>
        <div>
          <form id="validation-form">
            <div className='row'>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Vendor Organisation </label>
                  <div className="mb-3 error-placeholder">
                    <input type="text" className="form-control" value={this.state.voName} disabled />
                  </div>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Available Physical Qty </label>
                  <div className="mb-3 error-placeholder">
                    <input type="text" className="form-control" value={this.state.actualPhysicalQty} disabled />
                  </div>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label"> Available Damaged Qty</label>
                  <div className="mb-3 error-placeholder">
                    <input type="text" className="form-control" value={this.state.availableDQty} disabled />
                  </div>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3">
                  <label className="form-label" >Branch Name<span className="text-danger">*</span></label>
                  <select className="form-select" value={branchId} onChange={this.handleWareHouse}>
                    <option value=''>Select Branch Name</option>
                    {this.state.branchesList && this.state.branchesList.map((data, i) => <option value={data._id}>{data.saka}</option>)}
                  </select>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Ware Houses<span className="text-danger">*</span></label>
                  <div className="mb-3 error-placeholder">
                    <select className="form-select" name="validation-select" value={warehouseId} onChange={this.handleWareHouseData}>
                      <option value=''>Select WareHouse.</option>
                      {this.state.warehousesList && this.state.warehousesList.map((data, i) => <option value={data._id}>{data.giddangi}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Physical Qty <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" placeholder='Physical Qty'value={physicalQty} onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ physicalQty: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Damaged Qty </label>
                  <input type="text" className="form-control" placeholder='Damaged Qty'value={damageQty} onChange={(e) => { this.setState({ damageQty: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
            </div>
            <div className="row mt-4 mx-2">
              <p className='text-danger'>{this.state.errorMsg}</p>
              <div className="col-md-1">
                <button type="button" className="btn btn-primary" onClick={this.handleMove}>Move</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => {
  return {
    GetVoBranchesList: (body, cb) => dispatch(GetVoBranchesList(body, cb)),
    postWarehouseList: (body, cb) => dispatch(postWarehouseList(body, cb)),
    PostVndrItemsStockMoveCreate: (body, cb) => dispatch(PostVndrItemsStockMoveCreate(body, cb)),

  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoItemsStockMovesCreate);
