/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import Offcanvas from 'react-bootstrap/Offcanvas';
import moment from 'moment';

import ItemReviewRatingTabsComponent from './ItemReviewRatingsTabsComponent';
import ItmRvwRtngViewComponent from './ItemReviewRatingsViewComponent';
import ItemReviewRatingCreateComponent from '../../components/itemReviewRating/ItemReviewRatingsCreateComponent';
import ItemReviewRatingEditComponent from './ItemReviewRatingsEditComponent';
import { PostItemReviewRatingList } from '../../actions/itemReviewRatings/ItemReviewRatingActions';
import { PutItemReviewRatingStatusUpdate } from '../../actions/itemReviewRatings/ItemReviewRatingActions';
import { PutItemReviewRatingDelete } from '../../actions/itemReviewRatings/ItemReviewRatingActions';

import FooterComponent from '../../components/footer/FooterComponent';
import HeaderComponent from '../../components/header/HeaderComponent';
import { SidebarComponent } from '../../components/sidebar';

class ItemReviewRatingListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      enableDrawer: false,
      searchString: "",
      activePage: 1,
      status: 'New',
      pageLimit: 1,
      displayStatus: '',
      action: '',
      id: '',
      actions: { viewTitle: 'Item Review Rating View', createTitle: 'Item Review Rating Create', updateTitle: 'Item Review Rating Update' },
      itemReviewRatingListData: [],
      itmrvRtngStatusCount: [],
      itemData: {},
      delModal: false,
      ItmRvwList: {},
      statusModal: false,
      itemReviewRatingListCount: 0,
      itemsCount: 0,
      key: '',
      notes: ''
    }
  }
  componentDidMount() {
    this.handleUserList(this.state.activePage, this.state.searchString, this.state.status, this.state.pageLimit)
  }
  handleShow = () => {
    const { actions } = this.state;
    this.setState({ show: !this.state.show, action: actions.createTitle })
  }
  handleClose = () => {
    this.setState({ show: false })
  }
  handlePageChange = (activePage) => {
    this.setState({ activePage })
    this.handleUserList(this.state.activePage, this.state.searchString, this.state.status, this.state.pageLimit)
  }
  handleKeyInput = (e) => e.key === "Enter" && (this.handleApiCall());
  handleApiCall = () => {
    this.handleUserList(this.state.activePage, this.state.searchString, this.state.status, this.state.pageLimit);
  }
  handleChangeLimit = (e) => {
    let pageLimit = e.target.value;
    this.setState({ pageLimit, activePage: 1 });
    this.handleUserList(1, this.state.searchString, this.state.status, pageLimit);
  }
  hadleChangeSearchStr = (event) => {
    this.setState({ searchString: event.target.value });
    if (event.target.value === '') {
      this.handleUserList(this.state.activePage, '', this.state.status, this.state.pageLimit);
    }
  }
  handleUserList = (activePage, searchString, status, pageLimit) => {
    const reqBody = {
      activePage: activePage,
      searchStr: searchString,
      status,
      pageLimit: pageLimit
    }
    this.props.PostItemReviewRatingList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ itemReviewRatingListData: resObj.resData.result.itemReviewRatingListData, itemsCount: resObj.resData.result.itemReviewRatingListCount, itmrvRtngStatusCount: resObj.resData.result.itemRevRatingCount })
     } else {
        this.setState({ itemReviewRatingListData: [], itemReviewRatingListCount: 0, itmrvRtngStatusCount: [] })
      }
    })
  }
  handleOpenDrawer = () => {
    this.setState({
      enableDrawer: !this.state.enableDrawer
    })
  }
  handleSelectTab = (key) => {
    this.setState({ status: key })
    this.handleUserList(this.state.activePage, this.state.searchString, key, this.state.pageLimit);
  }
  handleViewShow = (_id) => {
    const id = _id
    const { actions } = this.state;
    this.setState({ show: !this.state.show, action: actions.viewTitle, id });
  }
  handleUpdateShow = (list) => {
    const id = list._id;
    const { actions } = this.state;
    this.setState({ show: !this.state.show, action: actions.updateTitle, id });
  }
  handleChangeStatus = (itemData, key) => {
    this.setState({ statusModal: true, itemData, key })
  }
  handleUpdateStatus = (status, itemData) => {
    const notes = this.setNotes(status);
    const hodaNotes = [notes, ...itemData.hodaNotes]
    const reqBody = {
      id: itemData._id,
      displayStatus: status == 'Approved' ? 'Active' : status == 'Rejected' ? 'Inactive' : 'Created',
      status,
      hodaNotes
    }
    this.props.PutItemReviewRatingStatusUpdate(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ statusModal: false, notes: '' })
        this.handleApiCall();
      } else {
        alert("Status Update Failed")
      }
    });
  }

  setNotes = (status) => {
    const utcMoment = moment.utc();
    const cDtStr =  utcMoment.format('YYYY-MM-DD HH:mm:ss')
    const _id = moment(cDtStr, 'YYYY-MM-DD HH:mm:ss').valueOf();
    return {
      _id,
      notes: this.state.notes,
      hoda: status,
      cDtStr
    }
  }
  handleDelete = (list) => {
    this.setState({ delModal: true, ItmRvwList: list })
  }
  deleteItmRvw = (list) => {
    this.props.PutItemReviewRatingDelete(list._id, (resObj) => {
      if (resObj.status == '200') {
        this.handleUserList(this.state.activePage, this.state.searchString, this.state.status, this.state.pageLimit);
        this.setState({ delModal: false })
      } else {
        alert('Delete Failed')
      }
    })
  }
  setStateData = (data) => this.setState({ ...data })

  render() {
    const NewCount = this.state.itmrvRtngStatusCount && this.state.itmrvRtngStatusCount.filter(item => item._id == "New" && item.count);
    const AssignedCount = this.state.itmrvRtngStatusCount && this.state.itmrvRtngStatusCount.filter(item => item._id == "Assigned" && item.count);
    const InprocessCount = this.state.itmrvRtngStatusCount && this.state.itmrvRtngStatusCount.filter(item => item._id == "Inprocess" && item.count);
    const EsculatedCount = this.state.itmrvRtngStatusCount && this.state.itmrvRtngStatusCount.filter(item => item._id == "Esculated" && item.count);
    const ApprovedCount = this.state.itmrvRtngStatusCount && this.state.itmrvRtngStatusCount.filter(item => item._id == "Approved" && item.count);
    const RejectedCount = this.state.itmrvRtngStatusCount && this.state.itmrvRtngStatusCount.filter(item => item._id == "Rejected" && item.count);
    const { action, actions } = this.state
    const itemRevData = this.props.ItemRevRatReducer.itemRevRatList;
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={this.handleShow}>
                <i className='fas fa-plus'>Add Review Rating</i>
              </a>
              <h1 className='h3 mb-3'>Vendor Customers-Review Rating</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Order Item Review Rating-List</h5>
                    </div >
                    <div className="row">
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "New" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet" >New</h6>
                            <h5 className="mb-0" >{NewCount.length ? NewCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Assigned" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Assigned</h6>
                            <h5 className="mb-0" >{AssignedCount.length ? AssignedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Inprocess" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Inprocess</h6>
                            <h5 className="mb-0" >{InprocessCount.length ? InprocessCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Esculated" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Esculated</h6>
                            <h5 className="mb-0" >{EsculatedCount.length ? EsculatedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Approved" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Approved</h6>
                            <h5 className="mb-0" >{ApprovedCount.length ? ApprovedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-1">
                        <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Rejected" ? '#9BC7EB' : '' }} >
                          <div className="card-body p-2 rounded">
                            <h6 className="mb-2 text-violet">Rejected</h6>
                            <h5 className="mb-0" >{RejectedCount.length ? RejectedCount[0].count : 0}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Tab.Container id="left-tabs-example" defaultActiveKey="New" onSelect={(key) => this.handleSelectTab(key)}>
                      <div class="tab">
                        <ul class="nav nav-tabs" role="tablist">
                          <Nav variant="pills">
                            <Nav.Item>
                              <Nav.Link eventKey="New">New</Nav.Link>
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
                              <Nav.Link eventKey="Approved">Approved</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                              <Nav.Link eventKey="Rejected">Rejected</Nav.Link>
                            </Nav.Item>
                          </Nav>
                        </ul>
                        <div>
                          <Tab.Content>
                            <Tab.Pane eventKey="New">
                              <h1>New</h1>
                              <ItemReviewRatingTabsComponent state={this.state} itemRevData={itemRevData} itemReviewRatingListData={this.state.itemReviewRatingListData} handleApiCall={this.handleApiCall} handleChangeStatus={this.handleChangeStatus} handleUpdateStatus={this.handleUpdateStatus} setStateData={this.setStateData} deleteItmRvw={this.deleteItmRvw}
                                handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} hadleChangeSearchStr={this.hadleChangeSearchStr} itemsCount={this.itemsCount} handlePageChange={this.handlePageChange} handleViewShow={this.handleViewShow} handleUpdateShow={this.handleUpdateShow} handleDelete={this.handleDelete} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Assigned">
                              <h1>Assigned</h1>
                              <ItemReviewRatingTabsComponent state={this.state} handleKeyInput={this.handleKeyInput} itemRevData={itemRevData} itemReviewRatingListData={this.state.itemReviewRatingListData} handleApiCall={this.handleApiCall} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData} deleteItmRvw={this.deleteItmRvw}
                                handleUpdateShow={this.handleUpdateShow} handleChangeLimit={this.handleChangeLimit} hadleChangeSearchStr={this.hadleChangeSearchStr} handlePageChange={this.handlePageChange} itemsCount={this.itemsCount} handleViewShow={this.handleViewShow} handleUpdateStatus={this.handleUpdateStatus} handleDelete={this.handleDelete} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Inprocess">
                              <h1>Inprocess</h1>
                              <ItemReviewRatingTabsComponent state={this.state} handleKeyInput={this.handleKeyInput} itemRevData={itemRevData} itemReviewRatingListData={this.state.itemReviewRatingListData} handleApiCall={this.handleApiCall} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData} deleteItmRvw={this.deleteItmRvw}
                                handleUpdateShow={this.handleUpdateShow} handleChangeLimit={this.handleChangeLimit} hadleChangeSearchStr={this.hadleChangeSearchStr} handlePageChange={this.handlePageChange} itemsCount={this.itemsCount} handleViewShow={this.handleViewShow} handleUpdateStatus={this.handleUpdateStatus} handleDelete={this.handleDelete} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Esculated">
                              <h1>Esculated</h1>
                              <ItemReviewRatingTabsComponent state={this.state} handleKeyInput={this.handleKeyInput} itemRevData={itemRevData} itemReviewRatingListData={this.state.itemReviewRatingListData} handleApiCall={this.handleApiCall} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData} deleteItmRvw={this.deleteItmRvw}
                                handleUpdateShow={this.handleUpdateShow} handleChangeLimit={this.handleChangeLimit} hadleChangeSearchStr={this.hadleChangeSearchStr} handlePageChange={this.handlePageChange} itemsCount={this.itemsCount} handleViewShow={this.handleViewShow} handleUpdateStatus={this.handleUpdateStatus} handleDelete={this.handleDelete} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Approved">
                              <h1>Approved</h1>
                              <ItemReviewRatingTabsComponent state={this.state} handleKeyInput={this.handleKeyInput} itemRevData={itemRevData} itemReviewRatingListData={this.state.itemReviewRatingListData} handleApiCall={this.handleApiCall} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData} deleteItmRvw={this.deleteItmRvw}
                                handleUpdateShow={this.handleUpdateShow} handleChangeLimit={this.handleChangeLimit} hadleChangeSearchStr={this.hadleChangeSearchStr} handlePageChange={this.handlePageChange} itemsCount={this.itemsCount} handleViewShow={this.handleViewShow} handleUpdateStatus={this.handleUpdateStatus} handleDelete={this.handleDelete} />
                            </Tab.Pane>
                            <Tab.Pane eventKey="Rejected">
                              <h1>Rejected </h1>
                              <ItemReviewRatingTabsComponent state={this.state} handleKeyInput={this.handleKeyInput} itemRevData={itemRevData} itemReviewRatingListData={this.state.itemReviewRatingListData} handleApiCall={this.handleApiCall} handleChangeStatus={this.handleChangeStatus} setStateData={this.setStateData} deleteItmRvw={this.deleteItmRvw}
                                handleUpdateShow={this.handleUpdateShow} handleChangeLimit={this.handleChangeLimit} hadleChangeSearchStr={this.hadleChangeSearchStr} handlePageChange={this.handlePageChange} itemsCount={this.itemsCount} handleViewShow={this.handleViewShow} handleUpdateStatus={this.handleUpdateStatus} handleDelete={this.handleDelete} />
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
              <Offcanvas show={this.state.show}  placement={this.state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title><h2>{action ? action : ''}</h2></Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.createTitle && < ItemReviewRatingCreateComponent handleApiCall={this.handleApiCall} handleClose={this.handleClose} />}
                  {action === actions.viewTitle && <ItmRvwRtngViewComponent id={this.state.id} handleClose={this.handleClose} handleApiCall={this.handleApiCall} />}
                  {action === actions.updateTitle && <ItemReviewRatingEditComponent id={this.state.id} handleClose={this.handleClose} handleApiCall={this.handleApiCall} handleUserList={this.handleUserList} />}
                </Offcanvas.Body>
              </Offcanvas>
            </div>
          </main>
          <FooterComponent />
        </div>
        <div>
          {this.state.show && <ItemReviewRatingCreateComponent state={this.state} handleClose={this.handleClose} />}
        </div>
      </div>
    );
  }
}
const mapStateToProps = (state) => ({
  ItemRevRatReducer: state.ItemRevRatReducer
});
const mapDistachToProps = (dispatch) => ({
  ItemReviewRatingCreateComponent: (body, cb) => dispatch(ItemReviewRatingCreateComponent(body, cb)),
  PostItemReviewRatingList: (body, cb) => dispatch(PostItemReviewRatingList(body, cb)),
  ItemReviewRatingEditComponent: (body, cb) => dispatch(ItemReviewRatingEditComponent(body, cb)),
  PutItemReviewRatingStatusUpdate: (body, cb) => dispatch(PutItemReviewRatingStatusUpdate(body, cb)),
  PutItemReviewRatingDelete: (body, cb) => dispatch(PutItemReviewRatingDelete(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItemReviewRatingListComponent);
