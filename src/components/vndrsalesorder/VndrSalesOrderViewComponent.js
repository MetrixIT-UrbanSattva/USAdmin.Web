/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import Modal from 'react-bootstrap/Modal';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { GetVndrSalesOrderView } from '../../actions/vndrsalesorder/VndrSalesOrderAction';
import { GetVndrSalesOrderItemsView } from '../../actions/vndrsalesorder/VndrSalesOrderAction'
import VndrSalesOrderItemsViewComponent from './VndrSalesOrderItemsViewComponent';
import VndrSalesOrdersEditComponent from './VndrSalesOrdersEditComponent';

class VndrSalesOrderViewComponent extends Component {

  constructor(props) {
    super(props);
    this.state = {
      sOData: [],
      sOGrpsData: [],
      itemData: {},
      groupData: {},
      modalKey: '',
      placement: 'end',
      statusModal: false,
      show: false
    }
  }
  componentDidMount = () => {
    const id = this.props.userId
    this.props.GetVndrSalesOrderView(this.props.userId, (resObj) => {
      if (resObj && resObj.status == '200') {
        const sOData = resObj.resData.result.salesOrderData;
        var sOGrpsData = resObj.resData.result.salesOrderGrpsData;
        this.setState({ sOData, sOGrpsData })
      }
    })
  }

  viewItemShow = (itemData, val) => {
    const modalKey = val == 'view' ? 'view' : 'pack';
    this.setState({ statusModal: true, itemData, modalKey })
  }

  editShow = (groupData) => {
    this.setState({ show: true, groupData })
  }

  handleClose = () => {
    this.setState({ statusModal: false });
  }

  handleshow = () => {
    this.setState({ show: false });
  }
  handleChangePoints = (e) => {
    this.setState(e)
  }

  render() {
    return (
      <div>
        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
          <div className='row mb-3'>
            <div className='col-sm-12 col-md-8'>
              {this.state.sOData.length > 0 && this.state.sOData.map((list, index) => {
                return (
                  <div className='col-50 mb-4' key={index}>
                    <label >Vendor</label> :
                    {list.voName}<br /><br />
                    <div>
                      <strong>
                        <label >SO Number</label> : {list.soCode}&nbsp;&nbsp;&nbsp;
                        <label >Ordered At</label> : {list.cDtStr}&nbsp;&nbsp;&nbsp;
                        <label >Status</label> : {list.soHoda}&nbsp;&nbsp;&nbsp;
                        <label >SOI Item Count</label> : {list.soiCount}&nbsp;&nbsp;&nbsp;
                        <label >Delivered Items Count</label> : {list.doiCount}&nbsp;&nbsp;&nbsp;
                        <label >Rejected Items Count</label> : {list.roiCount}&nbsp;&nbsp;&nbsp;
                        <label >Cancelled Items Count</label> : {list.coiCount}&nbsp;&nbsp;&nbsp;
                        <label >Total Amount</label> : {list.soTotalAmt}&nbsp;&nbsp;&nbsp;
                        <label >Discount Amount</label> : {(list.soTotalAmt) - (list.soNetAmt)}&nbsp;&nbsp;&nbsp;
                        <label >Net Amount</label> : {list.soNetAmt}<br /><br />
                        <h4>Delivery Location</h4><br />
                        <label >Location Name</label> : {list.sodl.lName}&nbsp;&nbsp;&nbsp;
                        <label >Contact Person</label> : {list.sodl.pName}&nbsp;&nbsp;&nbsp;
                        <label >Contact Mobile Number</label> : {list.sodl.mobCcNum}&nbsp;&nbsp;&nbsp;
                        <label >Contact Email Id</label> : {list.sodl.emID}&nbsp;&nbsp;&nbsp;
                        <label >House no</label> : {list.sodl.intiNum}&nbsp;&nbsp;&nbsp;
                        <label >Street</label> : {list.sodl.veedhi}&nbsp;&nbsp;&nbsp;
                        <label >Landmark</label> : {list.sodl.lmark}&nbsp;&nbsp;&nbsp;
                        <label >Country</label> : {list.sodl.desam}&nbsp;&nbsp;&nbsp;
                        <label >Pincode</label> : {list.sodl.pincode}&nbsp;&nbsp;&nbsp;
                        <label >State</label> : {list.sodl.rastr}&nbsp;&nbsp;&nbsp;
                        <label >District</label> : {list.sodl.jilla}&nbsp;&nbsp;&nbsp;
                        <label >Mandal</label> : {list.sodl.mandal}&nbsp;&nbsp;&nbsp;
                        <label >Village</label> : {list.sodl.vuru}&nbsp;&nbsp;&nbsp;</strong>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className='table-rasponsive'>
            <table className='table'>
              <thead>
                <tr>
                  <th scope='col'>Group Number</th>
                  <th scope='col'>Expected Delivery</th>
                  <th scope='col'>Actual Delivery</th>
                  <th scope='col'>Item Count</th>
                  <th scope='col'>Delivered Count</th>
                  <th scope='col'>Rejected Count</th>
                  <th scope='col'>Cancelled Count</th>
                  <th scope='col'>Total Amount</th>
                  <th scope='col'>Discount Amount</th>
                  <th scope='col'>Net Amount</th>
                  <th scope='col'>Status</th>
                  <th scope='col'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {this.state.sOGrpsData && this.state.sOGrpsData.map((list, index) => {
                  return (
                    <tr key={index}>
                      <td>{list.soGrpCode}</td>
                      <td>{list.edDtNum}</td>
                      <td>{list.adDtNum}</td>
                      <td>{list.soGrpCount}</td>
                      <td>{list.doGrpCount}</td>
                      <td>{list.roiCount}</td>
                      <td>{list.coiCount}</td>
                      <td>{list.gTotalAmt}</td>
                      <td>{(list.gTotalAmt) - (list.gNetAmt)}</td>
                      <td>{list.gNetAmt}</td>
                      <td>{list.soGrpHoda}</td>
                      <td>
                        {list.soGrpHoda == 'Confirmed' && <button className="btn btn-success m-2" onClick={() => this.viewItemShow(list, 'pack')} >Packed</button>}
                        {list.soGrpHoda == 'Packed' && <button className="btn btn-success m-2" onClick={() => this.viewItemShow(list, 'pack')} >Shipped</button>}
                        {list.soGrpHoda == 'Shipped' && <button className="btn btn-success m-2" onClick={() => this.viewItemShow(list, 'pack')} >Dispatched</button>}
                        {list.soGrpHoda == 'Dispatched' && <button className="btn btn-success m-2" onClick={() => this.viewItemShow(list, 'pack')} >On The Way</button>}
                        {list.soGrpHoda == 'On The Way' && <button className="btn btn-success m-2" onClick={() => this.viewItemShow(list, 'pack')} >Delivered</button>}
                        <a className='me-2' onClick={() => this.viewItemShow(list, 'view')} ><i className='fa fa-eye' ></i></a>
                        {(list.soGrpHoda !== 'Confirmed') && <a className='me-2' onClick={() => this.editShow(list)}><i className='fa fa-edit' ></i></a>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
        {/* Status Modal */}
        <Modal show={this.state.statusModal} onHide={() => this.setState({ statusModal: false })} className='modal-lg'>
          <Modal.Header closeButton onClick={this.handleClose} >
            <Modal.Title>Sales Order Items </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            < VndrSalesOrderItemsViewComponent handleApiCall={this.props.handleApiCall} GetVndrSalesOrderList={this.props.GetVndrSalesOrderList} setStateData={this.props.setStateData} modalKey={this.state.modalKey} itemData={this.state.itemData} viewItemShow={this.viewItemShow}
              handleClose={this.handleClose} />
          </Modal.Body>
          <Modal.Footer>
          </Modal.Footer>
        </Modal>
        {/* Status Modal End*/}
        {/* Off Canvas Start */}
        <Offcanvas show={this.state.show} onHide={() => this.setState({ show: false })} placement={this.state.placement} className='me-2'>
          <Offcanvas.Header closeButton onClick={this.handleshow}>
            <Offcanvas.Title>Offcanvas</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <VndrSalesOrdersEditComponent handleClose={this.props.handleClose} handleApiCall={this.props.handleApiCall} handleshow={this.handleshow} itemId={this.state.itemId} sOData={this.state.sOData} groupData={this.state.groupData} />
          </Offcanvas.Body>
        </Offcanvas>
        {/* Off Canvas End */}
      </div>

    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  GetVndrSalesOrderView: (body, callback) => dispatch(GetVndrSalesOrderView(body, callback)),
  GetVndrSalesOrderItemsView: (body, callback) => dispatch(GetVndrSalesOrderItemsView(body, callback)),

});


export default connect(mapStateToProps, mapDistachToProps)(VndrSalesOrderViewComponent);
