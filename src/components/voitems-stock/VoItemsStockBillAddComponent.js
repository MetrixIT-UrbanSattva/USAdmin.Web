/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import Accordion from 'react-bootstrap/Accordion';
import Spinner from 'react-bootstrap/Spinner'
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { GetVoBranchesList } from '../../actions/vendors/VoBranchesActions';
import { postWarehouseList } from '../../actions/vowh/VoWarehouseActions';
import { PostVndrOrgItemUnitsList } from '../../actions/vendorItems/VendorItemsActions';
import { PostVndrItemsStockBillCreate } from '../../actions/voitems-stock/VoItemsStockActions';

class VoItemsStockBillAddComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      placement: 'end',
      vndrOrgsList: [],
      branchesList: [],
      warehousesList: [],
      itemsList: [],
      branchData: {},
      vndrOrgsData: {},
      warehouseData: {},
      itemsStockListData: {},
      errorMsg: '',
      vndrOrg: '',
      voName: '',
      voCode: '',
      branchId: '',
      branchName: '',
      branchcode: '',
      giddangi: '',
      warehouseId: '',
      warehouseName: '',
      curntPgNum: 1,
      searchStr: '',
      spin: false,
      rLmt: 10,
      poVendor: '',
      poNum: '',
      poDate: '',
      poNetAmount: 0,
      poInvoiceDate: '',
      poInvoiceNum: '',
      poInvoiceAmount: 0,
      rLimit: 10,
      pageLimit: 50,
      cGst: 0,
      sGst: 0,
      cGstAmount: 0,
      sGstAmount: 0,
      gstAmount: 0,
      ptcGstAmt: 0,
      ptsGstAmt: 0,
      ptiGstAmt: 0,
      pNetCost: 0,
      onlyUnitCostWOG: 0,
      notes: '',
      item: '', itemId: '', catalog: '', hsn: '', lot: '', batch: '', invoiceQty: 0, receievedQty: 0, damagedQty: 0, gst: 0, unitCost: 0, totalUCost: 0, totalCost: 0,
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
    const vndrOrg = event.target.value;
    const vndrOrgs = this.state.vndrOrgsList.find(data => data._id == vndrOrg);
    const vndrOrgsData = vndrOrgs && vndrOrgs._id ? vndrOrgs : {}
    this.setState({ vndrOrg, vndrOrgsData, voName: vndrOrgsData.voName, voCode: vndrOrgsData.voCode, errorMsg: '' })
    this.getVndrBranList(1, this.state.rLmt, this.state.searchStr, vndrOrg);
    this.getItemsList(1, this.state.pageLimit, this.state.searchStr, vndrOrg)
  }
  getVndrBranList = (curntPgNum, rLmt, searchStr, vndrOrg) => {
    const reqBody = { curntPgNum, rLmt, searchStr, vndrOrg };
    this.props.GetVoBranchesList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        const branchesList = resObj.resData.result.branchesList.filter(data => data.vndrOrg == vndrOrg);
        this.setState({ curntPgNum, rLmt, searchStr, branchesList });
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
  handleWareHouse = (event) => {
    const branchId = event.target.value;
    const branch = this.state.branchesList.find(data => data._id == branchId);
    const branchData = branch && branch._id ? branch : {}
    this.setState({ branchId, branchData, branchName: branchData.saka, branchcode: branchData.sCode, errorMsg: '' });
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
    const warehouseId = event.target.value
    const warehouse = this.state.warehousesList.find(data => data._id == warehouseId);
    const warehouseData = warehouse && warehouse._id ? warehouse : {}
    this.setState({ warehouseData, warehouseId, warehouseName: warehouseData.giddangi, errorMsg: '' })
  }
  handleItemStockData = (e) => {
    const itemId = e.target.value
    const itemsStockList = this.state.itemsList.find(data => data._id == itemId);
    const itemsStockListData = itemsStockList && itemsStockList._id ? itemsStockList : {}
    this.setState({ itemsStockListData, itemId, item: itemsStockListData.itemPeru, errorMsg: '' })
  }
  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45 && event.charCode == 110) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }
  handleCal = (e) => {
    const { unitCost, receievedQty } = this.state;
    const onlyUnitCostWOG = receievedQty * unitCost
    const totalUCost = onlyUnitCostWOG + unitCost * (e.target.value / 100)
    this.setState({ gst: e.target.value, sGst: e.target.value / 2, cGst: e.target.value / 2, totalUCost, totalCost: totalUCost, errorMsg: '' })
  }
  handleCostData = (e) => {
    const { gst, receievedQty } = this.state
    const unitCost = e.target.value
    const onlyUnitCostWOG = receievedQty * unitCost
    const totalUCost = onlyUnitCostWOG + unitCost * (gst / 100)
    const gstAmount = unitCost * (gst / 100)
    const totalCost = totalUCost
    const sGstAmount = gstAmount / 2
    const cGstAmount = sGstAmount
    const ptcGstAmt = receievedQty * cGstAmount
    const ptsGstAmt = receievedQty * sGstAmount
    const ptiGstAmt = receievedQty * gstAmount
    const pNetCost = totalCost + ptiGstAmt
    this.setState({ unitCost, onlyUnitCostWOG, totalUCost, gstAmount, totalCost, sGstAmount, cGstAmount, ptcGstAmt, ptsGstAmt, ptiGstAmt, pNetCost, errorMsg: '' })
  }
  handleSubmit = () => {
    const { voName, vndrOrg, voCode, branchId, branchName, branchcode, warehouseName, poVendor, poNum, poDate, poNetAmount, poInvoiceDate, poInvoiceNum, poInvoiceAmount, item, catalog, hsn, lot, batch, invoiceQty, receievedQty, damagedQty, gst, gstAmount, unitCost, totalUCost, totalCost, pNetCost, itemsStockListData, sGst, cGst, sGstAmount, cGstAmount, ptcGstAmt, ptsGstAmt, ptiGstAmt, branchData, vndrOrgsData, warehouseData, notes } = this.state
    if (!voName) {
      this.setState({ errorMsg: "Vendor Organisation is required" });
    } else if (!branchName) {
      this.setState({ errorMsg: "Branch is required" });
    } else if (!warehouseName) {
      this.setState({ errorMsg: "Ware House is required" });
    } else if (!item) {
      this.setState({ errorMsg: "item is required" });
    } else if (!invoiceQty) {
      this.setState({ errorMsg: "Invoice Quantity is required" });
    } else if (!receievedQty) {
      this.setState({ errorMsg: "Receieved Qty is required" });
    } else if (invoiceQty != Number(receievedQty) + Number(damagedQty)) {
      this.setState({ errorMsg: "Invoice Quantity not Match with Sum of Receieved and Damaged Qty" });
    } else if (!gst) {
      this.setState({ errorMsg: "Gst is required" });
    } else if (!unitCost) {
      this.setState({ errorMsg: "Unit Cost is required" });
    } else if (!totalUCost) {
      this.setState({ errorMsg: "Total Unit Cost is required" });
    } else {
      const reqBody = { voName, vndrOrg, voCode, branchId, branchName, branchcode, warehouseName, poVendor, poNum, poDate, poNetAmount, poInvoiceDate, poInvoiceNum, poInvoiceAmount, item, catalog, hsn, lot, batch, invoiceQty, receievedQty, damagedQty, gst, gstAmount, ptcGstAmt, ptsGstAmt, ptiGstAmt, unitCost, totalUCost, totalCost, pNetCost, itemsStockListData, sGst, cGst, sGstAmount, cGstAmount, branchData, vndrOrgsData, warehouseData, notes }
      this.props.PostVndrItemsStockBillCreate(reqBody, resObj => {
        this.setState({ spin: true })
        if (resObj.status == '200') {
          setTimeout(() => {
            this.props.itemsStockList(1, this.props.rLmt, '')
            this.props.handleClose();
          }, 800);
        } else {
          setTimeout(() => {
            this.setState({ errorMsg: "Create Failed" })
          }, 100);
        }
      });
    }
  }

  render() {
    const { vndrOrg, branchId, notes, poVendor, poNum, poDate, poNetAmount, itemId, warehouseId, poInvoiceDate, poInvoiceNum, poInvoiceAmount, catalog, hsn, lot, batch, invoiceQty, receievedQty, damagedQty, gst, unitCost, totalUCost, totalCost } = this.state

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
                        <option value={item._id} key={i}>{item.voName}</option>
                      )}
                    </select>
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
                    <select className="form-control" name="validation-select" value={warehouseId} onChange={this.handleWareHouseData}>
                      <option value=''>Select WareHouse.</option>
                      {this.state.warehousesList && this.state.warehousesList.map((data, i) => <option value={data._id}>{data.giddangi}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Vendor</label>
                  <input type="text" className="form-control" value={poVendor} placeholder='Purchase Vendor' onChange={(e) => { this.setState({ poVendor: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Order Number</label>
                  <input type="text" className="form-control" value={poNum} placeholder='Purchase Order Number' onChange={(e) => { this.setState({ poNum: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Order Date</label>
                  <input type="text" className="form-control" value={poDate} placeholder='Purchase Order Date' onChange={(e) => { this.setState({ poDate: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Order Net Amount</label>
                  <input type="text" className="form-control" value={poNetAmount} placeholder='Purchase Order Net Amount' onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ poNetAmount: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Order Invoice Num</label>
                  <input type="text" className="form-control" value={poInvoiceNum} placeholder='Purchase Order Invoice Num' onChange={(e) => { this.setState({ poInvoiceNum: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Order Invoice Date</label>
                  <input type="text" className="form-control" value={poInvoiceDate} placeholder='Purchase Order Invoice Date' onChange={(e) => { this.setState({ poInvoiceDate: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
              <div className='col-3'>
                <div className="mb-3 error-placeholder">
                  <label className="form-label">Purchase Order Invoice Net Amount</label>
                  <input type="text" className="form-control" value={poInvoiceAmount} placeholder='Purchase Order Invoice Net Amount' onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ poInvoiceAmount: e.target.value, errorMsg: '' }) }} />
                </div>
              </div>
            </div>
          </form>
          <Accordion defaultActiveKey='0'>
            <Accordion.Item eventKey='1'>
              <Accordion.Header>Stock Details</Accordion.Header>
              <Accordion.Body>
                <div className='row' >
                  <div className='col-3'>
                    <div >
                      <div className='mb-3'>
                        <label className='form-label'>Item<span className='text-danger'>*</span></label>
                        <select className="form-select" value={itemId} onChange={this.handleItemStockData}>
                          <option value=''>Select Item</option>
                          {this.state.itemsList && this.state.itemsList.map((data, i) => <option value={data._id}>{data.itemPeru} - {data.units}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Catalog</label>
                      <input type='text' className='form-control' placeholder='Catalog Num' name='validation-email' value={catalog} onChange={(e) => { this.setState({ catalog: e.target.value }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>HSN</label>
                      <input type='text' className='form-control' placeholder='Hsn Num' name='validation-email' value={hsn} onChange={(e) => { this.setState({ hsn: e.target.value }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Lot Num</label>
                      <input type='text' className='form-control' placeholder='Lot Num' name='validation-email' value={lot} onChange={(e) => { this.setState({ lot: e.target.value }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Batch Num</label>
                      <input type='text' className='form-control' placeholder='Batch Num' name='validation-email' value={batch} onChange={(e) => { this.setState({ batch: e.target.value }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Invoice Qty <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Invoice Qty' name='validation-email' onKeyPress={this.handleNumerical} value={invoiceQty} onChange={(e) => { this.setState({ invoiceQty: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Received Qty<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Received Qty' name='validation-email' value={receievedQty} onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ receievedQty: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Damaged Qty</label>
                      <input type='text' className='form-control' placeholder='Damaged Qty' name='validation-email' value={damagedQty} onKeyPress={this.handleNumerical} onChange={(e) => { this.setState({ damagedQty: e.target.value, errorMsg: '' }) }} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <div className='mb-3'>
                        <label className='form-label'>GST %<span className='text-danger'>*</span></label>
                        <select className='form-control' value={gst} onChange={(e) => this.handleCal(e)}>
                          <option value=''>Select GST%</option>
                          <option value='5'>5%</option>
                          <option value='12'>12%</option>
                          <option value='18'>18%</option>
                          <option value='28'>28%</option>
                        </select>
                      </div></div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Unit Cost<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Unit Cost' name='validation-email' value={unitCost} onKeyPress={this.handleNumerical} onChange={this.handleCostData} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Total Unit Cost <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' placeholder='Total Unit Cost' name='validation-email' value={totalUCost} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Total Cost</label>
                      <input type='text' className='form-control' placeholder='Total Cost' name='validation-email' value={totalCost} />
                    </div>
                  </div>
                  <div className='col-3'>
                    <div className='mb-3'>
                      <label className='form-label'>Notes</label>
                      <textarea type='text' className='form-control' placeholder='Notes' name='validation-email' value={notes} onChange={(e) => { this.setState({ notes: e.target.value }) }} />
                    </div>
                  </div>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
          <div className="row mt-4 mx-2">
            <p className='text-danger'>{this.state.errorMsg}</p>
            <div> {this.state.spin ? <Spinner animation="border" variant="primary" /> : ''}</div>
            <div className="col-md-1">
              <button type="button" className="btn btn-primary" onClick={this.handleSubmit}>Submit</button>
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
    postWarehouseList: (body, cb) => dispatch(postWarehouseList(body, cb)),
    PostVndrOrgItemUnitsList: (body, cb) => dispatch(PostVndrOrgItemUnitsList(body, cb)),
    PostVndrItemsStockBillCreate: (body, cb) => dispatch(PostVndrItemsStockBillCreate(body, cb)),
  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoItemsStockBillAddComponent);
