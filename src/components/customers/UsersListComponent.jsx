/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';

import hashHistory from '../../hashHistory';

import {getVocUsersList, putVocUserStatusUpdate} from '../../actions/customers/CustomersActions';
import {SidebarComponent} from '../sidebar';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import VocUsersCreateComponent from './UsersCreateComponent';
import VocCartListComponent from '../../components/custmerscart/VocCartListComponent';
import VocUsersEditComponent from './UsersEditComponent';
import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';

class VocUsersListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      usersList: [],
      usersListCount: 0,
      placement: 'end',
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      errorMsg: '',
      statusModal: false,
      userObj: {},
      status: '',
      action: '',
      actions: { crtTitle: 'User Create', editTitle: 'User Edit', cartTitle: 'User Cart' },
      userData: {}
    };
  }

  componentDidMount = () => {
    const {actPgNum, rLmt, searchStr} = this.state;
    this.getUsersListData(actPgNum, rLmt, searchStr);
  }
  getUsersListData = (actPgNum, rLmt, searchStr) => {
    const reqBody = {actPgNum, searchStr, rLmt};
    this.props.getVocUsersList(reqBody, (resObj) => {
        if (resObj && resObj.status == '200') {
        this.setState({actPgNum, rLmt, searchStr, usersList: resObj.resData.vocUsrsList, usersListCount: resObj.resData.vocUsrsListCount});
      }
    })
  }
  handleRecordsLimit = (event) => {
    const rLmt = event.target.value;
    const {actPgNum, searchStr} = this.state;
    this.getUsersListData(actPgNum, rLmt, searchStr);
  }
  handlePageChange = (actPgNum) => {
    const {rLmt, searchStr} = this.state;
    this.getUsersListData(actPgNum, rLmt, searchStr);
  }

  getUsersList = () => this.componentDidMount();
  handleSearchChange = (e) => {
    this.setState({ searchStr: e.target.value });
    if (e.target.value === '') {
      this.getUsersListData(this.state.actPgNum, this.state.rLmt, '')
    }
  }
  handleKeyInput = (e) => e.key === 'Enter' && this.componentDidMount();

  handleShow = (action) => this.setState({ show: true, action, cartList: false });
  handleClose = () => this.setState({ show: false, action: '', recordId: '', userData: {} });

  handleEdit = (recordId) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.editTitle, recordId });
  }
  handleUserCart = (userData) => {
    const { actions } = this.state;
    this.setState({ show: !this.state.show, action: actions.cartTitle, userData });
  }
  handleChangeStatus = (userObj) => {
    if (userObj.uHoda == "Active") {
      this.setState({ statusModal: true, userObj, status: userObj.uHoda ,errorMsg:''})
    } else {
      this.setState({ statusModal: true, userObj, status: userObj.uHoda ,errorMsg:''});
    }
  }
  handleUpdateStatus = (status, userObj) => {
    const reqBody = {
      recordId: userObj._id,
      status
    };
    this.props.putVocUserStatusUpdate(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.getUsersListData(this.state.actPgNum, this.state.rLmt, this.state.searchStr);
        this.setState({ statusModal: false})
      } else {
        this.setState({ statusModal: true, userObj, errorMsg:"Status Update Is Failed" })
      }
    });
  }


  render() {
    const { recordId, action, actions, actPgNum, rLmt, searchStr, usersList, usersListCount, placement, show } = this.state;
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight'
                onClick = {() => this.handleShow(actions.crtTitle)} >
                <i className='fas fa-plus'></i> Create Customer
              </a>
              <h1 className='h3 mb-3'>CustomersUsersList</h1>
              <div className='row'>
                <div className='col-08'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>usersList</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select value={rLmt} onChange={this.handleRecordsLimit} name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm'>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className='col-sm-12 col-md-6'>
                            <div id='datatables-reponsive_filter' className='dataTables_filter'>
                              <label> <input type='search' className='form-control form-control-sm' placeholder='Search Here' aria-controls='datatables-reponsive'
                                value={searchStr} onChange={this.handleSearchChange} onKeyPress={this.handleKeyInput} />
                                <span className=' bg-violet' id='inputGroup-sizing-default'> <button className='btn btn-default btn-md bg-violet' onClick={this.getUsersList}> Search</button></span>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col'>Vendor</th>
                                <th scope='col'>User Name</th>
                                <th scope='col'>User ID</th>
                                <th scope='col'>Mobile No.</th>
                                <th scope='col'>Email</th>
                                <th scope='col'>Status</th>
                                <th scope='col'>Created At</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            {usersList.length > 0 ? <tbody>
                              {usersList.map((userObj, i) => {
                                return (
                                  <tr key={userObj._id}>
                                    <td>{userObj.voName + ' - ' + userObj.voCode}</td>
                                    <td>{userObj.pName}</td>
                                    <td>{userObj.refUID}</td>
                                    <td>{userObj.mobCcNum}</td>
                                    <td>{userObj.emID}</td>
                                    <td>{userObj.uHoda}</td>
                                    <td>{userObj.cDtStr}</td>
                                    <td className='table-action'>
                                      <a className='me-2' ><i className='fa fa-shopping-cart' title='Cart' onClick={() => this.handleUserCart(userObj)}></i></a>
                                      <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary' onClick={() => this.handleEdit(userObj._id)}><i className='fa fa-edit'></i></a>
                                      <a className='me-2' onClick={() => hashHistory.push(`/user_profile/${userObj._id}`)}><i className='fa fa-user'></i></a>
                                      <button className="btn btn-sm success m-2"
                                        style={userObj.uHoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                                        onClick={() => this.handleChangeStatus(userObj)}>{userObj.uHoda === 'Active' ? 'Inactive' : 'Active'}</button>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody> : <div className='text-center'>No Data</div>}
                          </table>
                          {this.state.usersListCount &&
                            <div>
                              <Pagination
                                activePage={actPgNum}
                                itemsCountPerPage={rLmt}
                                totalItemsCount={usersListCount}
                                pageRangeDisplayed={5}
                                onChange={this.handlePageChange}
                              />
                            </div>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Off Canvas Start */}
              <Offcanvas show={show} onHide={this.handleClose} placement={placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Vendor Customers {action ? ' - ' + action : ''}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.cartTitle && <VocCartListComponent userData={this.state.userData} />}
                  {action === actions.crtTitle && <VocUsersCreateComponent getUsersListData={this.getUsersListData} handleClose={this.handleClose} rLmt={rLmt} />}
                  {action === actions.editTitle && <VocUsersEditComponent recordId={recordId} getUsersListData={this.getUsersListData} handleClose={this.handleClose} rLmt={rLmt} />}
                </Offcanvas.Body>
              </Offcanvas>
            </div>
            <div>
            <Modal show={this.state.statusModal} onHide={() => this.setState({ statusModal: false })} className='modal-s'>
              <Modal.Header closeButton>
                <Modal.Title>Customer User Status Update</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Modal.Dialog><h1>Do You Want To Change The Status {this.state.status == 'Active' ? 'InActive' : 'Active'} ?</h1></Modal.Dialog>
              </Modal.Body>
              <Modal.Footer>
                <p className='text-danger'>{this.state.errorMsg}</p>
                <Button variant="primary" onClick={() => this.handleUpdateStatus(this.state.status == 'Active' ? 'InActive' : 'Active', this.state.userObj)}>Yes</Button>
                <Button variant="secondary" onClick={() => this.setState({ statusModal: false })}> Close</Button>
              </Modal.Footer>
            </Modal>
          </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    );
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  getVocUsersList: (body, cb) => dispatch(getVocUsersList(body, cb)),
  putVocUserStatusUpdate: (body, cb) => dispatch(putVocUserStatusUpdate(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VocUsersListComponent);