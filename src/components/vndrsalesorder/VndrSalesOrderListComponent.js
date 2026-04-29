/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import { connect } from 'react-redux';
import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import Offcanvas from 'react-bootstrap/Offcanvas';



import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import VndrTabsComponent from './VndrSalesOrderTabsComponent'
import VndrSalesOrderViewComponent from './VndrSalesOrderViewComponent'



import { GetVndrSalesOrderList, vndrSalesOrderStatusUpdate } from '../../actions/vndrsalesorder/VndrSalesOrderAction'

class VndrSalesOrderListComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      enableDrawer: false,
      sortBy: '',
      activePage: 1,
      statusModal: false,
      action: '',
      userId: '',
      actions: {},
      searchStr: '',
      pageLimit: 10,
      salesOrderList: [],
      salesOrderGrpsList: [],
      salesOrderStatusCount: [],
      salesOrderListCount: 0,
      itemData: {},
      voName: props.voName,
      voCode: props.voCode,
      key: 'Placed',
      id: props.vndrOrg,
      status: 'Placed',

    }
  }

  handleShow = () => {
    this.setState({ show: !this.state.show })
  }

  viewShow = (id) => {
    const userId = id
    this.setState({ show: !this.state.show, userId })
  }
  handleClose = () => {
    this.setState({ show: false });
  }

  handleOpenDrawer = () => {
    this.setState({
      enableDrawer: !this.state.enableDrawer
    })
  }

  componentDidMount = () => {
    this.GetVndrSalesOrderList(this.state.activePage, this.state.id, this.state.searchStr, "Placed", this.state.pageLimit);
  }

  GetVndrSalesOrderList = (activePage, id, searchStr, status, pageLimit) => {
    const reqBody = { activePage, id, searchStr, status, pageLimit };
    this.props.GetVndrSalesOrderList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        var salesOrderList = resObj.resData.result.soList.voSalesOrderData;
        var salesOrderGrpsList = resObj.resData.result.soList.salesOrderGrpsData;
        var salesOrderListCount = resObj.resData.result.soList.voSalesOrderCount;
        const salesOrderStatusCount = resObj.resData && resObj.resData.result && resObj.resData.result.soStatusCount;
        this.setState({ salesOrderList, salesOrderGrpsList, salesOrderStatusCount, salesOrderListCount });
      } else {
        this.setState({ salesOrderList: [] });
      }
    });
  }

  handleSelectTab = (key) => {
    this.setState({ key })
    this.GetVndrSalesOrderList(this.state.activePage, this.state.id, this.state.searchStr, key, this.state.pageLimit);
  }

  handleChangeLimit = (e) => {
    let pageLimit = e.target.value;
    this.setState({ pageLimit, activePage: 1 });
    this.GetVndrSalesOrderList(1, this.state.id, this.state.searchStr, this.state.key, pageLimit);
  }

  handleApiCall = () => {
    this.GetVndrSalesOrderList(this.state.activePage, this.state.id, this.state.searchStr, this.state.key, this.state.pageLimit);
  }

  handleKeyInput = (e) => e.key === "Enter" && this.handleApiCall();

  hadleChangeSearchStr = (e) => {
    const searchStr = e.target.value;
    this.setState({ searchStr })
    searchStr == '' && this.GetVndrSalesOrderList(this.state.activePage, this.state.id, '', this.state.key, this.state.pageLimit);
  }

  handleChangePage = (activePage) => {
    const { searchStr, pageLimit } = this.state;
    this.setState({ activePage })
    this.GetVndrSalesOrderList(this.state.activePage, this.state.id, searchStr, this.state.key, pageLimit);
  }

  handleChangeStatus = (itemData) => {
    this.setState({ statusModal: true, itemData })
  }

  handleUpdateStatus = (itemData) => {
    const reqBody = {
      id: itemData._id,
      status: "Confirmed"
    }
    this.props.vndrSalesOrderStatusUpdate(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ statusModal: false })
        this.handleApiCall();
      } else {
        alert("Status Update Failed")
      }
    });
  }
  setStateData = (data) => {
    this.setState({ ...data });
  }

  render() {
    const PlacedCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Placed" && item.count);
    const ConfirmedCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Confirmed" && item.count);
    const InprocessCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Inprocess" && item.count);
    const CompletedCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Completed" && item.count);
    const ClosedCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Closed" && item.count);
    const CancelledCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Cancelled" && item.count);
    const RejectedCount = this.state.salesOrderStatusCount && this.state.salesOrderStatusCount.filter(item => item._id == "Rejected" && item.count);
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' >
                <i className='fas fa-plus'></i> Add Sales Order
              </a>
              <h1 className='h3 mb-3'>Vendor Sales Order List </h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-body'>
                      <div className="row">
                        <div className='col-12 mb-3'>
                          <label >Organisation Name</label> :{this.state.voName}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<label>Vendor Code</label> :{this.state.voCode}<br />
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Placed" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet" >Placed</h6>
                              <h5 className="mb-0" >{PlacedCount.length ? PlacedCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Confirmed" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet">Confirmed</h6>
                              <h5 className="mb-0" >{ConfirmedCount.length ? ConfirmedCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Inprocess" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet">Inprocess</h6>
                              <h5 className="mb-0" >{InprocessCount.length ? InprocessCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Completed" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet">Completed</h6>
                              <h5 className="mb-0" >{CompletedCount.length ? CompletedCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Closed" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet">Closed</h6>
                              <h5 className="mb-0" >{ClosedCount.length ? ClosedCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Cancelled" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet">Cancelled</h6>
                              <h5 className="mb-0" >{CancelledCount.length ? CancelledCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-1">
                          <div className="card rounded border-violet" style={{ backgroundColor: this.state.key == "Rejected" ? '#9bc7eb' : '' }} >
                            <div className="card-body p-2 rounded">
                              <h6 className="mb-2 text-violet">Rejected</h6>
                              <h5 className="mb-0" >{RejectedCount.length ? RejectedCount[0].count : 0}</h5>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Tab.Container id="left-tabs-example" defaultActiveKey="Placed" onSelect={(key) => this.handleSelectTab(key)}>
                        <div className="tab">
                          <ul className="nav nav-tabs" role="tablist">
                            <Nav variant="pills">
                              <Nav.Item>
                                <Nav.Link eventKey="Placed" >Placed</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="Confirmed" >Confirmed</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="Inprocess">Inprocess</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="Completed">Completed</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="Closed">Closed</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="Cancelled">Cancelled</Nav.Link>
                              </Nav.Item>
                              <Nav.Item>
                                <Nav.Link eventKey="Rejected">Rejected</Nav.Link>
                              </Nav.Item>
                            </Nav>
                          </ul>
                          <div>
                            <Tab.Content>
                              <Tab.Pane eventKey="Placed">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                              <Tab.Pane eventKey="Confirmed">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                              <Tab.Pane eventKey="Inprocess">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                              <Tab.Pane eventKey="Completed">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                              <Tab.Pane eventKey="Closed">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                              <Tab.Pane eventKey="Cancelled">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                              <Tab.Pane eventKey="Rejected">
                                <VndrTabsComponent salesOrderList={this.state.salesOrderList} state={this.state} handleChangePage={(e) => this.handleChangePage(e)} hadleChangeSearchStr={this.hadleChangeSearchStr}
                                  handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData}
                                  handleUpdateStatus={this.handleUpdateStatus} viewShow={this.viewShow} handleApiCall={this.handleApiCall} />
                              </Tab.Pane>
                            </Tab.Content>
                          </div>
                        </div>
                      </Tab.Container>
                    </div>
                  </div>
                </div>
              </div>


              {/* Off Canvas Start */}
              <Offcanvas show={this.state.show} onHide={this.handleClose} placement={this.state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Sales Order View</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  < VndrSalesOrderViewComponent handleClose={this.handleClose} handleApiCall={this.handleApiCall} GetVndrSalesOrderList={this.GetVndrSalesOrderList} setStateData={this.setStateData} userId={this.state.userId} viewShow={this.viewShow} />
                </Offcanvas.Body>
              </Offcanvas>
              {/* Off Canvas End */}
            </div>
          </main>

          <FooterComponent />
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  GetVndrSalesOrderList: (body, callback) => dispatch(GetVndrSalesOrderList(body, callback)),
  vndrSalesOrderStatusUpdate: (body, callback) => dispatch(vndrSalesOrderStatusUpdate(body, callback)),
});


export default connect(mapStateToProps, mapDistachToProps)(VndrSalesOrderListComponent);