/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import { PostItemRRReportsView, PostItemRRReportsStatusUpdate, PostItemRRReportsEdit } from '../../actions/ItemReviewRatingeports/ItemRRReportsActions';
import { PostVndrItemView } from '../../actions/vendorItems/VendorItemsActions';
import { PostItemReviewRatingView } from '../../actions/itemReviewRatings/ItemReviewRatingActions';
import { GetAdminUsersList } from '../../actions/admin_users/AdminUsersActions';
import ItemRRReportEditComponent from './ItemRRReportEditComponent';

var { v4: uuidv4 } = require('uuid');

class ItemRRReportViewComponent extends Component {
  constructor(props) {
    super(props)

    this.state = {
      reportViewData: {},
      vndrItemDetails: {},
      resData: {},
      statusModal: false,
      actPgNum: 1,
      rLimit: 10,
      searchStr: '',
      usersList: [],
      status: '',
      assignedUser: {},
      erroMsg: '',
      selectedUser: '',
      user: '',
      selectedUserId: '',
      assignNotes: '',
      message: '',
      editModal: false,
      errorMsg: '',
      reportMsg: '',
      reportId: '',
      selectedOption: ''
    }
  }
  componentDidMount() {
    this.reportView();
    this.getVendorItemViewData();
    this.reviewList();
    this.usersList(this.state.actPgNum, this.state.rLimit, this.state.searchStr);
  }
  reportView = () => {
    this.props.PostItemRRReportsView(this.props.reportsData._id, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ reportViewData: resObj.resData.result });
      } else {
        this.setState({ reportViewData: {} });
      }
    })
  }
  getVendorItemViewData = () => {
    this.props.PostVndrItemView(this.props.reportsData.item, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrItemDetails: resObj.resData.result.vndrOrgsItemUnitsData[0], })
      } else {
        this.setState({ vndrItemDetails: {} })
      }
    });
  }
  reviewList = () => {
    const id = this.props.reportsData.cirr;
    const reqBody = { id };
    this.props.PostItemReviewRatingView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ resData: resObj.resData.result })
      }
    })
  }
  usersList = (actPgNum, rLimit, searchStr) => {
    const reqBody = { actPgNum, rLimit, searchStr };
    this.props.GetAdminUsersList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ usersList: resObj.resData.result.admnUsersList });
      } else {
        this.setState({ usersList: [] });
      }
    })
  }
  assignClick = (status) => {
    this.setState({ statusModal: !this.state.statusModal, status })
  }
  assignedUserChange = (e) => {
    const selectedUserId = e.target.value;
    const selectedUser = this.state.usersList.find(user => user._id === selectedUserId);
    this.setState({ selectedUserId, selectedUser, erroMsg: '' })
  }
  assignUserClick = (status, selectedUser, selectedUserId, reportViewData) => {
    if (this.state.reportViewData.hoda == "Reported" && !selectedUserId) {
      this.setState({ erroMsg: 'Please select user' })
    } else {
      let hodaStatus = this.setStatus(status);
      const hodaArr = [hodaStatus, ...reportViewData.hodaArr]
      const reqBody = {
        id: reportViewData._id,
        assignedUserId: selectedUser._id ? selectedUser._id : '',
        assignedUserFullName: selectedUser._id ? selectedUser.pName : '',
        assignedUserShortName: selectedUser._id ? selectedUser.mName : '',
        assignedUserNumber: selectedUser._id ? selectedUser.mobNum : '',
        assignedUserEmail: selectedUser._id ? selectedUser.emID : '',
        assignedUserrefUID: selectedUser._id ? selectedUser.refUID : '',
        status,
        hodaArr
      }
      this.props.PostItemRRReportsStatusUpdate(reqBody, (resObj) => {
        if (resObj.status == '200') {
          this.setState({ statusModal: false });
          this.props.handleClose();
          this.props.reportsDataAPiCall();
        } else {
          this.setState({ erroMsg: 'assign failed' })
        }
      });
    }
  }
  setStatus = (status) => {
    return {
      _id: uuidv4(),
      hoda: status,
      notes: this.state.assignNotes,
      msg: this.state.message,
    }
  }
  handleEditReport = (data) => {
    this.setState({ editModal: !this.state.editModal, reportId: data._id, selectedOption: data.reportType })
  }
  setStateData = (data) => {
    this.setState({ ...data })
  };
  reportChange = (value) => {
    this.setState({ errorMsg: '', selectedOption: value })
  }
  editReport = () => {
    const reqBody = {
      reportType: this.state.selectedOption,
      reportMsg: this.state.reportMsg,
      id: this.state.reportId
    }
    this.props.PostItemRRReportsEdit(reqBody, (resObj) => {
      if (resObj.status === '200') {
        this.setState({ editModal: false, reportMsg: '' })
        this.reportView();
      } else {
        this.setState({ editModal: true })
      }
    })
  }
  render() {
    const { handleClose } = this.props;
    return (
      <div>
        <form id="validation-form">
          <h3>Item Details</h3>
          <div className='row each-row my-3'>
            <div className='col-2'>
              <h6 className='heading'>Item Image</h6>
            </div>
            <div className='col-2'>
              <label><img style={{ width: 100, height: 100 }} src={this.state.vndrItemDetails.filePath} /></label>
            </div>
          </div>
          <div className='row each-row my-3'>
            <div className='col-2'>
              <h6 className='heading'>Item Name</h6>
            </div>
            <div className='col-2'>
              <label>{this.state.vndrItemDetails.itemPeru}</label>
            </div>
          </div>
          <div className='row each-row my-3'>
            <div className='col-2'>
              <h6 className='heading'>Units</h6>
            </div>
            <div className='col-2'>
              <label>{this.state.vndrItemDetails.units}</label>
            </div>
          </div>
          <hr />
          {this.state.resData._id ? <div>
            <h3>Review Details</h3>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Review</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.review}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Rating</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.rating}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Likes</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.lCount}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Dislikes</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.resData.dlCount}</label>
              </div>
            </div>
            <hr />
          </div> : ''}
          <h3>Report Details</h3>
          <div className='d-flex justify-content-between'>
            <div className='col-sm-10'>
              <div className='row each-row my-3'>
                <div className='col-2'>
                  <h6 className='heading'>Ticket Number</h6>
                </div>
                <div className='col-6'>
                  <label>{this.state.reportViewData.ticketNum}</label>
                </div>
              </div>
              <div className='row each-row my-3'>
                <div className='col-2'>
                  <h6 className='heading'>Reported Type</h6>
                </div>
                <div className='col-6'>
                  <label>{this.state.reportViewData.reportType}</label>
                </div>
              </div>
              <div className='row each-row my-3'>
                <div className='col-2'>
                  <h6 className='heading'>Reported Message</h6>
                </div>
                <div className='col-6'>
                  <label>{this.state.reportViewData.reportMsg}</label>
                </div>
              </div>
              <div className='row each-row my-3'>
                <div className='col-2'>
                  <h6 className='heading'>Reported User</h6>
                </div>
                <div className='col-6'>
                  <label>{this.state.reportViewData.pName}</label>
                </div>
              </div>
              <div className='row each-row my-3'>
                <div className='col-2'>
                  <h6 className='heading'>Review Rating Id</h6>
                </div>
                <div className='col-6'>
                  <label>{this.state.reportViewData.cirr}</label>
                </div>
              </div>
              <div className='row each-row my-3'>
                <div className='col-2'>
                  <h6 className='heading'>Item Code</h6>
                </div>
                <div className='col-6'>
                  <label>{this.state.reportViewData.itemCode}</label>
                </div>
              </div>
            </div>
            <div className='col-sm-1'>
              <a className="me-2" > <i className="fa fa-edit" title='Item Review Rating Report Update' onClick={() => this.handleEditReport(this.state.reportViewData)}></i></a>
            </div>
          </div>
          <hr />
          {/* ================================= */}
          <h3>Assigned User Details</h3>
          {this.state.reportViewData.hoda == "Assigned" || this.state.reportViewData.hoda == "Inprocess" || this.state.reportViewData.hoda == "Esculated" || this.state.reportViewData.hoda == "Completed" ? <div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Assign Notes</h6>
              </div>
              <div className='col-2'>
                <ul>
                  {this.state.reportViewData.hodaArr.length > 0 && this.state.reportViewData.hodaArr.map((item, i, arr) => {
                    return (
                      <div>
                        {i < arr.length - 1 ? <li key={i}>{item.notes}</li> : ''}
                      </div>
                    )
                  })}
                </ul>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Assign Message</h6>
              </div>
              <div className='col-2'>
                <ul>
                  {this.state.reportViewData.hodaArr.length > 0 && this.state.reportViewData.hodaArr.map((item, i, arr) => {
                    return (
                      <div>
                        {i < arr.length - 1 ? <li key={i}>{item.msg}</li> : ''}
                      </div>
                    )
                  })}
                </ul>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Assigned To</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.reportViewData.apName}</label>
              </div>
            </div>
            <div className='row each-row my-3'>
              <div className='col-2'>
                <h6 className='heading'>Assigned Email</h6>
              </div>
              <div className='col-2'>
                <label>{this.state.reportViewData.aemID}</label>
              </div>
            </div>
          </div > : ''}
          {/* ======================================= */}
        </form >
        <div className='col-sm-6 d-flex justify-content-between'>
          {this.state.reportViewData.hoda === "Reported" ? <button className='btn btn-success' onClick={() => this.assignClick('Assigned')}>Assign</button> : ''}
          {this.state.reportViewData.hoda === "Assigned" ? <button className='btn btn-success' onClick={() => this.assignClick('Inprocess')}>In Process</button> : ''}
          {this.state.reportViewData.hoda === "Inprocess" ? <button className='btn btn-success' onClick={() => this.assignClick('Esculated')}>Esculated</button> : ''}
          {this.state.reportViewData.hoda === "Assigned" || this.state.reportViewData.hoda === "Inprocess" || this.state.reportViewData.hoda === "Esculated" ?
            <>
              <button className='btn btn-success' onClick={() => this.assignClick('acceptReport')}>Accept Report</button>
              <button className='btn btn-success' onClick={() => this.assignClick('declineReport')}>Decline Report</button>
            </>
            : ''}
          {this.state.reportViewData.hoda === "Esculated" ? <button className='btn btn-success' onClick={() => this.assignClick('Completed')}>Completed</button> : ''}
          <button className='btn btn-danger' onClick={handleClose}>Back</button>
        </div>
        {/* Status Modal */}
        <Modal show={this.state.statusModal} onHide={() => { this.setState({ statusModal: false }) }} className='modal'>
          <Modal.Header closeButton>
            <Modal.Title>Item Review Rating Report Status Update</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {this.state.reportViewData.hoda == "Reported" && <div>
              Item is assigned to
              <select className="form-control" id="cityName" placeholder="AreaLocality" maxLength='100' value={this.state.selectedUserId} onChange={(e) => this.assignedUserChange(e)}>
                <option value=''>Select</option>
                {this.state.usersList && this.state.usersList.length > 0 && this.state.usersList.map((item, i) => {
                  return (
                    <option key={i} value={item._id}>{item.pName}</option>
                  )
                })}
              </select>
            </div>}
            <div className='col-12'>
              <label> Notes</label>
              <textarea className='form-control' value={this.state.assignNotes} onChange={(e) => this.setState({ assignNotes: e.target.value })} name='validation-text'></textarea>
            </div>
            <div className='col-12'>
              <label> Message</label>
              <textarea className='form-control' value={this.state.message} onChange={(e) => this.setState({ message: e.target.value })} name='validation-text'></textarea>
            </div>
          </Modal.Body>
          <p className='text-danger text-success'>{this.state.erroMsg}</p>
          <Modal.Footer>
            <Button variant="primary" onClick={() => this.setState({ statusModal: false })}>
              No
            </Button>
            <Button variant="danger" onClick={() => this.assignUserClick(this.state.status, this.state.selectedUser, this.state.selectedUserId, this.state.reportViewData)}>
              Yes
            </Button>
          </Modal.Footer>
        </Modal>
        {/* Edit Modal */}
        <Modal show={this.state.editModal} onHide={() => { this.setState({ editModal: false, reportMsg: '' }) }} className='modal-xl'>
          <Modal.Header closeButton>
            <Modal.Title>Item Review Rating Report Update</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <ItemRRReportEditComponent reportChange={this.reportChange} state={this.state} setStateData={this.setStateData} />
          </Modal.Body>
          <p className='text-danger text-success'>{this.state.erroMsg}</p>
          <Modal.Footer>
            <Button variant="primary" onClick={() => this.setState({ editModal: false, reportMsg: '' })}>
              No
            </Button>
            <Button variant="danger" onClick={this.editReport}>
              Yes
            </Button>
          </Modal.Footer>
        </Modal>
      </div >
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostItemRRReportsView: (id, callback) => dispatch(PostItemRRReportsView(id, callback)),
  PostVndrItemView: (id, cb) => dispatch(PostVndrItemView(id, cb)),
  PostItemReviewRatingView: (body, cb) => dispatch(PostItemReviewRatingView(body, cb)),
  GetAdminUsersList: (body, cb) => dispatch(GetAdminUsersList(body, cb)),
  PostItemRRReportsStatusUpdate: (body, cb) => dispatch(PostItemRRReportsStatusUpdate(body, cb)),
  PostItemRRReportsEdit: (body, cb) => dispatch(PostItemRRReportsEdit(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItemRRReportViewComponent);
