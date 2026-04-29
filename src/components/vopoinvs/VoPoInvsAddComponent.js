/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import Accordion from 'react-bootstrap/Accordion';
import { connect } from 'react-redux';
import React, { Component } from 'react';
import { GetVoBranchesList } from '../../actions/vendors/VoBranchesActions';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { PostVndrOrgItemUnitsList } from '../../actions/vendorItems/VendorItemsActions';
import { PostVndrPoInvoiceCreate } from '../../actions/vopoinvs/VoPoInvsActions';
import VoPoInvsSubAddComponent from './VoPoInvsSubAddComponent';
import VoPoInvsBillShipComponent from './VoPoInvsBillShipComponent';


class VoPoInvsAddComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show: true,
      placement: 'end',
      vndrOrgsList: [],
      branchesList: [],
      itemsList: [],
      warehousesList: [],
      warehousesShipList: [],
      vndrOrgsData: {},
      branchData: {},
      branchShipData: {},
      warehouseData: {},
      warehouseShipData: {},
      errorMsg: '',
      disabled: false,
      vndrOrg: '',
      voName: '',
      voCode: '',
      branchId: '',
      branchShipId: '',
      branchName: '',
      branchShipName: '',
      warehouseId: '',
      warehouseShipId: '',
      warehouseName: '',
      warehouseShipName: '',
      branchcode: '',
      branchShipcode: '',
      warehouseCode: '',
      warehouseShipCode: '',
      warehouseShipCount: 0,
      warehouseAddress: '',
      warehouseShipAddress: '',
      poVendor: '',
      poNum: '',
      poGst: '',
      poCin: '',
      poDate: '',
      poInvoiceDate: '',
      poInvoiceNum: '',
      poInvoiceAmount: 0,
      itemsCount: 1,
      totalCost: 0,
      totalreceievedQty: 0,
      totaldamagedQty: 0,
      totalItemsQty: 0,
      itAmt: 0,
      totalPoInvCGstAmount: 0,
      totalPoInvGstAmount: 0,
      totalPoInvSGstAmount: 0,
      curntPgNum: 1,
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      rLimit: 10,
      pageLimit: 50,
      notes: '',
      itemData: [{ item: '', itemCode: '', voItem: '', voiCode: '', vibagam: '', isPackPremium: '', samuham: '', vargam: '', upaVargam: '', rakam: '', maker: '', make: '', model: '', icn: '', itemPeru: '', sku: '', catalog: '', hsn: '', lot: '', batch: '', barcode: '', upc: '', units: '', receievedQty: 0, damagedQty: 0, totalQty: 0, procureUnitCost: 0, gst: 0, cGst: 0, sGst: 0, gstAmount: 0, cGstAmount: 0, sGstAmount: 0, totalCGstAmount: 0, totalSGstAmount: 0, totalUnitCost: 0, totalProcureCost: 0, totalGstAmount: 0, netProcureCost: 0, notes: '' }]
    }
  }

  componentDidMount() {
    this.getVndrOrgList();
  }
  getVndrOrgList = () => {
    const reqBody = { activePage: 1, pageLimit: 50, searchString: '' };
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList });
      }
    });
  }
  handleBranchAndItems = (event) => {
    this.setState({ vndrOrg: event.target.value })
    const vndrOrg = event.target.value;
    const vndrOrgs = this.state.vndrOrgsList.find(data => data._id == vndrOrg);
    const vndrOrgsData = vndrOrgs && vndrOrgs._id ? vndrOrgs : {}
    this.setState({ vndrOrgsData, voName: vndrOrgsData.voName, voCode: vndrOrgsData.voCode, errorMsg: '' })
    this.getVndrBranList(1, this.state.rLmt, this.state.searchStr, vndrOrg);
    this.getItemsList(1, this.state.pageLimit, this.state.searchStr, vndrOrg)
  }
  getVndrBranList = (curntPgNum, rLmt, searchStr, vndrOrg) => {
    const reqBody = { curntPgNum, rLmt, searchStr, vndrOrg };
    this.props.GetVoBranchesList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        const branchesList = resObj.resData.result.branchesList.filter(data => data.vndrOrg == vndrOrg);
        this.setState({ curntPgNum, rLmt, searchStr, branchesList, show: true });
      }
    });
  }
  getItemsList = (crntPgNum, pageLimit, searchStr, vndrOrg) => {
    const reqBody = { crntPgNum, pageLimit, searchStr, vndrOrg };
    this.props.PostVndrOrgItemUnitsList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        const itemsList = resObj.resData.result.voItemUnitsListData.filter(data => data.vndrOrg == vndrOrg)
        this.setState({ itemsList });
      }
    });
  }
  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45 && event.charCode == 110) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }

  displayTotal = (orderData) => {
    let totalCost = 0
    let totalreceievedQty = 0
    let totaldamagedQty = 0
    let totalItemsQty = 0
    let itAmt = 0
    let totalPoInvCGstAmount = 0
    let totalPoInvGstAmount = 0
    let totalPoInvSGstAmount = 0
    orderData.map(item => {
      totalCost = totalCost + item.netProcureCost
      totalreceievedQty = totalreceievedQty + item.receievedQty
      totaldamagedQty = totaldamagedQty + item.damagedQty
      totalItemsQty = totalItemsQty + item.totalQty
      itAmt = itAmt + item.totalProcureCost
      totalPoInvCGstAmount = totalPoInvCGstAmount + item.totalCGstAmount
      totalPoInvGstAmount = totalPoInvGstAmount + item.totalGstAmount
      totalPoInvSGstAmount = totalPoInvSGstAmount + item.totalSGstAmount
    })
    this.setState({ totalCost, totalreceievedQty, totaldamagedQty, totalItemsQty, itAmt, totalPoInvCGstAmount, totalPoInvGstAmount, totalPoInvSGstAmount })
  }

  addOrderRow = () => {
    this.itemOrderValidation(this.state.itemData, 0, (resdata) => {
      if (resdata == 'Success') {
        const data = [{ item: '', sku: '', catalog: '', hsn: '', lot: '', batch: '', barcode: '', upc: '', receievedQty: 0, damagedQty: 0, totalQty: 0, procureUnitCost: 0, gst: 0, gstAmount: 0, totalProcureCost: 0, totalGstAmount: 0, netProcureCost: 0, notes: '' }];
        const arrayData = [...this.state.itemData, ...data];
        this.setState({ itemData: arrayData, itemsCount: this.state.itemData.length + 1 })
      }
    });
  }

  itemOrderValidation = (itemOrderData, i, callback) => {
    const data = itemOrderData;
    if (i < data.length) {
      if (!data[i].item || !data[i].lot || !data[i].batch || !data[i].receievedQty || !data[i].barcode || !data[i].procureUnitCost) {
        this.setState({ errorMsg: 'Please Fill Mandatory Fields' });
        callback('Failed');
      } else {
        this.itemOrderValidation(itemOrderData, i + 1, callback)
      }
    } else {
      callback('Success');
    }
  }
  setData = (data) => {
    this.setState({ ...data });
  }
  deleteItemUnit = (record) => {
    const data = this.state.itemData.filter(r => r !== record);
    this.setState({ itemData: data, errorMsg: '', itemsCount: data.length })
  }
  errorMessage = () => {
    this.setState({ errorMsg: '' })
  }
  handleSubmit = () => {
    const { vndrOrg, voName, voCode, branchName, branchShipName, warehouseName, warehouseShipName, poVendor, poNum, poGst, poCin, poDate, poInvoiceDate, poInvoiceNum, poInvoiceAmount, actPgNum, searchStr, rLmt, totalPoInvCGstAmount, totalPoInvGstAmount, totalPoInvSGstAmount, itAmt, itemData, totalCost, itemsCount, totalItemsQty, totaldamagedQty, totalreceievedQty, branchData, branchShipData, warehouseData, warehouseShipData } = this.state
    if (!voName) {
      this.setState({ errorMsg: "Vendor is required" });
    } else if (!poVendor) {
      this.setState({ errorMsg: "PO Vendor is required" });
    } else if (!poNum) {
      this.setState({ errorMsg: "PO Number is required" });
    } else if (!poDate) {
      this.setState({ errorMsg: "PO Date is required" });
    } else if (!poInvoiceNum) {
      this.setState({ errorMsg: "PO Invoice Number is required" });
    } else if (!poInvoiceDate) {
      this.setState({ errorMsg: "PO Invoice Date is required" });
    } else if (!poInvoiceAmount) {
      this.setState({ errorMsg: "PO Invoice Amount is required" });
    } else if (!branchName) {
      this.setState({ errorMsg: "Bill to Branch Name is required" });
    } else if (!warehouseName) {
      this.setState({ errorMsg: "Bill to Warehouse Name is required" });
    } else if (!branchShipName) {
      this.setState({ errorMsg: "Ship to Branch name is required" });
    } else if (!warehouseShipName) {
      this.setState({ errorMsg: "Ship to Warehouse Name is required is required" });
    } else if (poInvoiceAmount != totalCost) {
      this.setState({ errorMsg: " PO Invoice Amount is not match to Net Cost, Please check Net Cost OR Please fill Purchase Order Details" });
    } else {
      this.itemOrderValidation(this.state.itemData, 0, (resdata) => {
        if (resdata == 'Success') {
          const reqBody = { vndrOrg, voCode, voName, branchName, itAmt, branchShipName, warehouseShipName, warehouseName, totalPoInvCGstAmount, totalPoInvGstAmount, totalPoInvSGstAmount, itemData, poVendor, poGst, poCin, poNum, poDate, poInvoiceNum, branchData, branchShipData, warehouseData, warehouseShipData, poInvoiceDate, poInvoiceAmount, totalCost, itemsCount, totalItemsQty, totaldamagedQty, totalreceievedQty }
          this.props.PostVndrPoInvoiceCreate(reqBody, (resObj) => {
            if (resObj.status == '200') {
              this.props.poInvList(actPgNum, rLmt, searchStr)
              setTimeout(() => {
                this.props.handleClose();
              }, 100);
            } else {
              setTimeout(() => {
                this.setState({ errorMsg: "Purchase Order Create Failed" })
              }, 100);
            }
          });
        }
      });
    }
  }

  render() {
    const { vndrOrg, poGst, poCin, poVendor, poNum, poDate, poInvoiceDate, poInvoiceNum, poInvoiceAmount, warehousesList, warehousesShipList, branchData, branchShipData, warehouseData, warehouseShipData, warehouseShipCount,
      warehouseShipAddress, warehouseAddress, warehouseName, branchId, branchShipId, branchesList, branchShipName, branchShipcode, warehouseShipName, branchName, branchcode, warehouseId, disabled, warehouseShipId, warehouseShipCode, warehouseCode, } = this.state
    return (
      <div>
        <div>
          <form id="validation-form">
            <div className='row'>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Vendor Organisation <span className="text-danger">*</span></label>
                  <div className="mb-3 error-placeholder">
                    <select className="form-control" name="validation-select" value={vndrOrg} onChange={this.handleBranchAndItems}>
                      <option value=''>Select Vendor Organisation...</option>
                      {this.state.vndrOrgsList && this.state.vndrOrgsList.map((item, i) =>
                        <option value={item._id} key={i}>{item.voName}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Vender <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" placeholder='PO Vender' value={poVendor} onChange={(e) => { this.setState({ poVendor: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Vender GST</label>
                  <input type="text" className="form-control" placeholder='PO Vender GST' value={poGst} onChange={(e) => { this.setState({ poGst: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO CIN</label>
                  <input type="text" className="form-control" placeholder='PO CIN' value={poCin} onChange={(e) => { this.setState({ poCin: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Num <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" placeholder='PO Num' value={poNum} onChange={(e) => { this.setState({ poNum: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Date <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" placeholder='PO Date' value={poDate} onChange={(e) => { this.setState({ poDate: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Invoice Num <span className='text-danger'>*</span></label>
                  <input type="text" className="form-control" placeholder='PO Invoice Num' value={poInvoiceNum} onChange={(e) => { this.setState({ poInvoiceNum: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Invoice Date <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" placeholder='PO Invoice Date' value={poInvoiceDate} onChange={(e) => { this.setState({ poInvoiceDate: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">PO Invoice Amount <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" placeholder='PO Invoice Amount' value={poInvoiceAmount} onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ poInvoiceAmount: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Net Cost</label>
                  <input type="text" className="form-control" placeholder='Net Cost' disabled value={this.state.totalCost} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label"> Items Count</label>
                  <input type="text" className="form-control" placeholder='Items Count' disabled value={this.state.itemsCount} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Items Total Qty</label>
                  <input type="text" className="form-control" placeholder='Items Total Qty' disabled value={this.state.totalItemsQty} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Total Receieved Qty</label>
                  <input type="text" className="form-control" placeholder='Total Receieved Qty' disabled value={this.state.totalreceievedQty} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Total Damaged Qty</label>
                  <input type="text" className="form-control" placeholder='Total Damaged Qty' disabled value={this.state.totaldamagedQty} />
                </div>
              </div>
            </div>
          </form>
          {this.state.show && <VoPoInvsBillShipComponent branchesList={branchesList} warehousesShipList={warehousesShipList} setData={this.setData} disabled={disabled} warehousesList={warehousesList} branchData={branchData} branchShipData={branchShipData} warehouseData={warehouseData} warehouseShipData={warehouseShipData} warehouseShipCount={warehouseShipCount}
            warehouseShipAddress={warehouseShipAddress} warehouseName={warehouseName} warehouseAddress={warehouseAddress} warehouseShipName={warehouseShipName} branchId={branchId} branchShipId={branchShipId} branchShipName={branchShipName} branchShipcode={branchShipcode} branchName={branchName} branchcode={branchcode} warehouseId={warehouseId} warehouseShipId={warehouseShipId} warehouseShipCode={warehouseShipCode} warehouseCode={warehouseCode} errorMessage={this.errorMessage} />}
          <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="1">
              <Accordion.Header>Purchase Order</Accordion.Header>
              <Accordion.Body>
                <div className='row'>
                  <VoPoInvsSubAddComponent deleteItemUnit={this.deleteItemUnit} setData={this.setData} orderData={this.state.itemData} itemsList={this.state.itemsList} handleSubmit={this.handleSubmit} errorMessage={this.errorMessage} displayTotal={this.displayTotal} />
                  <div className="col-sm-3">
                    <div className='mb-1'>
                      <button type='button' className='btn btn-sm btn-primary' onClick={this.addOrderRow}><i className="fa fa-plus"></i> Add </button>
                    </div>
                  </div>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
          <div className="row mt-4 mx-2">
            <p className='text-danger'>{this.state.errorMsg}</p>
            <div className="col-md-1">
              <button type="button" className="btn btn-primary" onClick={this.handleSubmit}>Create</button>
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
    PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
    GetVoBranchesList: (body, cb) => dispatch(GetVoBranchesList(body, cb)),
    PostVndrOrgItemUnitsList: (body, cb) => dispatch(PostVndrOrgItemUnitsList(body, cb)),
    PostVndrPoInvoiceCreate: (body, cb) => dispatch(PostVndrPoInvoiceCreate(body, cb)),

  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoPoInvsAddComponent);
