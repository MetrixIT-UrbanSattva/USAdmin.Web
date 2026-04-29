/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Accordion from 'react-bootstrap/Accordion';
import { connect } from 'react-redux';

import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import ItemReportsTabsComponent from './ItemReportsTabsComponent';
import ItemRRReportEditComponent from './ItemRRReportEditComponent';
import ItemRRReportViewComponent from './ItemRRReportViewComponent';
import { PostItemRRReportsList, PostItemRRReportsDelete } from '../../actions/ItemReviewRatingeports/ItemRRReportsActions';

class ItemRRReportListComponent extends Component {
  constructor(props) {
    super(props)
    this.state = {
      enableDrawer: false,
      show: false,
      rvRtngreportsList: [],
      rvRtngreportsListByStatus: [],
      rvRtngreportsListCount: 0,
      crntPgNum: 1,
      pageLimit: 1,
      searchStr: '',
      reportsData: {},
      itemReportsList: {},
      status: 'Reported',
      delModal: false,
      vndrOrgsItemFlsData: [],
      key: '',
      actions: { viewTitle: 'Item Review Rating Report View'}
    }
  }
  componentDidMount() {
    this.reportsList(this.state.crntPgNum, this.state.pageLimit, this.state.status, this.state.searchStr);
  }
  reportsList = (crntPgNum, pageLimit, status, searchStr) => {
    const reqBody = {
      crntPgNum, pageLimit, status, searchStr
    }
    this.props.PostItemRRReportsList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        this.setState({ rvRtngreportsList: resObj.resData.result.custsRRReportsList, rvRtngreportsListByStatus: resObj.resData.result.custsRRReportsListByStatus, rvRtngreportsListCount: resObj.resData.result.custsRRReportsListCount })
      } else {
        this.setState({ rvRtngreportsList: [], rvRtngreportsListByStatus: [], rvRtngreportsListCount: 0 })
      }
    })
  }
  handleSelectTab = (key) => {
    this.setState({ status: key })
    this.reportsList(this.state.crntPgNum, 1, key, this.state.searchStr);
  }
  handleOpenDrawer = () => {
    this.setState({ enableDrawer: !this.state.enableDrawer })
  }
  handleClose = () => {
    this.setState({ show: false })
  }
  handleChangeLimit = (e) => {
    let pageLimit = e.target.value;
    this.setState({ pageLimit, crntPgNum: 1 });
    this.reportsList(1, pageLimit, this.state.status, this.state.searchStr);
  }
  handlePageChange = (activePage) => {
    this.setState({ activePage })
    this.reportsList(activePage, this.state.pageLimit, this.state.status, this.state.searchStr);
  }
  hadleChangeSearchStr = (event) => {
    this.setState({ searchStr: event.target.value });
    if (event.target.value === '') {
      this.reportsList(this.state.crntPgNum, this.state.pageLimit, this.state.status, '');
    }
  }
  handleKeyInput = (e) => e.key === "Enter" && (this.handleApiCall());
  handleApiCall = () => {
    this.reportsList(this.state.crntPgNum, this.state.pageLimit, this.state.status, this.state.searchStr);
  }
  handleViewReport = (item) => {
    const { actions } = this.state;
    this.setState({ show: !this.state.show, action: actions.viewTitle, reportsData: item })
  }
  handleDeleteReport = (item) => {
    this.setState({ delModal: true, reportsData: item });
  }
  deleteItmReport = (list) => {
    this.props.PostItemRRReportsDelete(list._id, (resObj) => {
      if (resObj.status == '200') {
        this.reportsList(this.state.crntPgNum, this.state.pageLimit, this.state.status, this.state.searchStr);
        this.setState({ delModal: false })
      } else {
        alert('Delete Failed')
      }
    })
  }
  setStateData = (data) => this.setState({ ...data })
  reportsDataAPiCall = () => {
    this.reportsList(this.state.crntPgNum, this.state.pageLimit, this.state.status, this.state.searchStr);
  }
  render() {
    const { action, actions } = this.state;
    const reportedCount = this.state.rvRtngreportsListByStatus && this.state.rvRtngreportsListByStatus.filter(item => item._id == "Reported" && item.count);
    const assignedCount = this.state.rvRtngreportsListByStatus && this.state.rvRtngreportsListByStatus.filter(item => item._id == "Assigned" && item.count);
    const inprocessCount = this.state.rvRtngreportsListByStatus && this.state.rvRtngreportsListByStatus.filter(item => item._id == "Inprocess" && item.count);
    const esculatedCount = this.state.rvRtngreportsListByStatus && this.state.rvRtngreportsListByStatus.filter(item => item._id == "Esculated" && item.count);
    const completedCount = this.state.rvRtngreportsListByStatus && this.state.rvRtngreportsListByStatus.filter(item => item._id == "Completed" && item.count);
    const closedCount = this.state.rvRtngreportsListByStatus && this.state.rvRtngreportsListByStatus.filter(item => item._id == "Closed" && item.count);
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              {/* <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight'>
                <i className='fas fa-plus'>Add Review Rating Report</i>
              </a> */}
              <h1 className='h3 mb-3'>Vendor Customers-Review Rating Report</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Order Item Review Rating Report-List</h5>
                    </div >
                    <div className="row">
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Reported" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet" >Reported</h6>
                            <h5 className="mb-0" >{reportedCount.length ? reportedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Assigned" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Assigned</h6>
                            <h5 className="mb-0" >{assignedCount.length ? assignedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Inprocess" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Inprocess</h6>
                            <h5 className="mb-0" >{inprocessCount.length ? inprocessCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Esculated" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Esculated</h6>
                            <h5 className="mb-0" >{esculatedCount.length ? esculatedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Completed" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Completed</h6>
                            <h5 className="mb-0" >{completedCount.length ? completedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Closed" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Closed</h6>
                            <h5 className="mb-0" >{closedCount.length ? closedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Tab.Container id="left-tabs-example" defaultActiveKey="Reported" onSelect={(key) => this.handleSelectTab(key)}>
                      <div class="tab">
                        <ul class="nav nav-tabs" role="tablist">
                          <Nav variant="pills">
                            <Nav.Item>
                              <Nav.Link eventKey="Reported">Reported</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="Assigned">Assigned</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="Inprocess">Inprocess</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="Esculated">Esculated</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="Completed">Completed</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="Closed">Closed</Nav.Link>
                            </Nav.Item>
                          </Nav>
                        </ul>
                        <div>
                          <Tab.Content>
                            <Tab.Pane eventKey="Reported">
                              <h1>Reported</h1>
                              <ItemReportsTabsComponent state={this.state} handleViewReport={this.handleViewReport} handleDeleteReport={this.handleDeleteReport} handleChangeLimit={this.handleChangeLimit} setStateData={this.setStateData} handlePageChange={this.handlePageChange}
                                hadleChangeSearchStr={this.hadleChangeSearchStr} handleKeyInput={this.handleKeyInput} handleApiCall={this.handleApiCall} deleteItmReport={this.deleteItmReport} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Assigned">
                              <h1>Assigned</h1>
                              <ItemReportsTabsComponent state={this.state} handleViewReport={this.handleViewReport} handleDeleteReport={this.handleDeleteReport} handleChangeLimit={this.handleChangeLimit} setStateData={this.setStateData} handlePageChange={this.handlePageChange}
                                hadleChangeSearchStr={this.hadleChangeSearchStr} handleKeyInput={this.handleKeyInput} handleApiCall={this.handleApiCall} deleteItmReport={this.deleteItmReport} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Inprocess">
                              <h1>Inprocess</h1>
                              <ItemReportsTabsComponent state={this.state} handleViewReport={this.handleViewReport} handleDeleteReport={this.handleDeleteReport} handleChangeLimit={this.handleChangeLimit} setStateData={this.setStateData} handlePageChange={this.handlePageChange}
                                hadleChangeSearchStr={this.hadleChangeSearchStr} handleKeyInput={this.handleKeyInput} handleApiCall={this.handleApiCall} deleteItmReport={this.deleteItmReport} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Esculated">
                              <h1>Esculated</h1>
                              <ItemReportsTabsComponent state={this.state} handleViewReport={this.handleViewReport} handleDeleteReport={this.handleDeleteReport} handleChangeLimit={this.handleChangeLimit} setStateData={this.setStateData} handlePageChange={this.handlePageChange}
                                hadleChangeSearchStr={this.hadleChangeSearchStr} handleKeyInput={this.handleKeyInput} handleApiCall={this.handleApiCall} deleteItmReport={this.deleteItmReport} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Completed">
                              <h1>Completed</h1>
                              <ItemReportsTabsComponent state={this.state} handleViewReport={this.handleViewReport} handleDeleteReport={this.handleDeleteReport} handleChangeLimit={this.handleChangeLimit} setStateData={this.setStateData} handlePageChange={this.handlePageChange}
                                hadleChangeSearchStr={this.hadleChangeSearchStr} handleKeyInput={this.handleKeyInput} handleApiCall={this.handleApiCall} deleteItmReport={this.deleteItmReport} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Closed">
                              <h1>Closed </h1>
                              <ItemReportsTabsComponent state={this.state} handleViewReport={this.handleViewReport} handleDeleteReport={this.handleDeleteReport} handleChangeLimit={this.handleChangeLimit} setStateData={this.setStateData} handlePageChange={this.handlePageChange}
                                hadleChangeSearchStr={this.hadleChangeSearchStr} handleKeyInput={this.handleKeyInput} handleApiCall={this.handleApiCall} deleteItmReport={this.deleteItmReport} />
                            </Tab.Pane>
                          </Tab.Content>
                        </div>
                      </div>
                    </Tab.Container>
                  </div>
                </div>
              </div>
              {/* BEGIN primary modal */}
              <div className='modal fade' id='defaultModalPrimary' tabIndex='-1' role='dialog' aria-hidden='true'>
                <div className='modal-dialog' role='document'>
                  <div className='modal-content'>
                    <div className='modal-header'>
                      <h5 className='modal-title'>Default modal</h5>
                      <button type='button' className='btn-close' data-bs-dismiss='modal' aria-label='Close'></button>
                    </div>
                    <div className='modal-body m-3'>
                      <p className='mb-0'>Use Bootstrap’s JavaScript modal plugin to add dialogs to your site for lightboxes, user notifications, or completely custom content.</p>
                    </div>
                    <div className='modal-footer'>
                      <button type='button' className='btn btn-secondary' data-bs-dismiss='modal'>Close</button>
                      <button type='button' className='btn btn-primary'>Save changes</button>
                    </div>
                  </div>
                </div>
              </div>
              {/* END primary modal */}
              <Offcanvas show={this.state.show} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title><h2>{action ? action : ''}</h2></Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.viewTitle && <ItemRRReportViewComponent handleClose={this.handleClose} reportsData={this.state.reportsData} reportsDataAPiCall={this.reportsDataAPiCall} state={this.state} />}
                </Offcanvas.Body>
              </Offcanvas>
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostItemRRReportsList: (body, cb) => dispatch(PostItemRRReportsList(body, cb)),
  PostItemRRReportsDelete: (id, cb) => dispatch(PostItemRRReportsDelete(id, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItemRRReportListComponent);