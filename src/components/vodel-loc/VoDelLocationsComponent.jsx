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

import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import { PostVoDeliveryLoList, PutVoDeliveryLoDelete, PutVoDeliveryLoStatus } from '../../actions/vodeliverylo/VoDeliveryLoActions';
import VoDelLocationCreateComponent from './VoDelLocationCreateComponent';
import VoDeLocationViewComponent from './VoDeLocationViewComponent';
import VoDelLocationEditComponent from './VoDelLocationEditComponent';
import VoDelLocationsComponentModel from './VoDelLocationComponentModel';

import '../../styles/MonthBasketStyles.css';

const placement = 'end';

class VoDelLocationsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      curntPgNum: 1,
      searchStr: '',
      rLmt: 10,
      dlObj: {},
      status: '',
      isDelete: false,
      recordId: '',
      viewAction: false,
      statusModal: false
    };
  }

  componentDidMount() {
    const { curntPgNum, rLmt, searchStr } = this.state;
    this.getVoDeliveryLoList(curntPgNum, rLmt, searchStr);
  }

  getVoDeliveryLoList = (curntPgNum, rLmt, searchStr) => {
    const reqBody = { curntPgNum, rLmt, searchStr };
    this.props.PostVoDeliveryLoList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        this.setState({ curntPgNum, rLmt, searchStr });
      }
    });
  }

  inputValueChange = (event) => {
    const searchStr = event.target.value;
    if (!searchStr) {
      this.getVoDeliveryLoList(1, this.state.rLmt, searchStr);
    } else {
      this.setState({ searchStr });
    }
  }

  handleSearchKeyPress = (event) => event.key === 'Enter' && this.getVoDeliveryLoList(1, this.state.rLmt, this.state.searchStr);

  pageChange = (event) => {
    const rLmt = event.target.value;
    this.getVoDeliveryLoList(1, rLmt, this.state.searchStr);
  }

  handleStatusUpdate = (status, dlObj) => {
    const reqBody = { recordId: dlObj._id, hoda:status };
    this.props.PutVoDeliveryLoStatus(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.getVoDeliveryLoList(this.state.curntPgNum, this.state.rLmt, this.state.searchStr);
        this.setState({statusModal: false });
      } else {
        this.setState({ statusModal: true, dlObj, errorMsg: 'Status update failed' });
      }
    });
  }

  deletePopUp = (dlObj) => this.setState({ isDelete: true, dlObj, errorMsg: '' });

  handleDelete = (dlObj) => {
    const reqBody = { recordId: dlObj._id };
    this.props.PutVoDeliveryLoDelete(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.getVoDeliveryLoList(this.state.curntPgNum, this.state.rLmt, this.state.searchStr);
        this.setState({ isDelete: false });
      } else {
        this.setState({ isDelete: true, dlObj, errorMsg: 'Delete Failed' })
      }
    });
  }

  onStatusHide = () =>  this.setState({ statusModal: false });

  onDeleteHide=() => this.setState({ isDelete: false });
  

  handleChangePage = (pageNum) => this.getVoDeliveryLoList(pageNum, this.state.rLmt, this.state.searchStr);

  render() {
    const { deliveryLocationList, deliveryLocationListCount } = this.props.VoDelLocationReducer;
    const { show, vo, actions, action, recordId } = this.props.state;
    const { handleShow, handleClose } = this.props;
    const {rLmt, curntPgNum, statusModal, status, isDelete, dlObj, errorMsg} = this.state;
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={() => handleShow(actions.create)}>
                <i className='fas fa-plus'></i> Add Locations
              </a>
              <h1 className='h3 mb-3'>Vendor Delivery Locations</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'><strong>{vo.voName}</strong> - Locations List</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select onChange={this.pageChange} value={rLmt} name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm'>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className='col-sm-12 col-md-6'>
                            <div id='datatables-reponsive_filter' className='dataTables_filter'>
                              <label>Search: <input onChange={this.inputValueChange} onKeyPress={this.handleSearchKeyPress} type='search' className='form-control form-control-sm' placeholder='' aria-controls='datatables-reponsive' />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col'>Vendor Name</th>
                                <th scope='col'>Location Type</th>
                                <th scope='col'>Location Name</th>
                                <th scope='col'>Country</th>
                                <th scope='col'>State</th>
                                <th scope='col'>District</th>
                                <th scope='col'>Pincode</th>
                                <th scope='col'>Status</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {deliveryLocationList.map((dlObj, i) => (
                                <tr key={dlObj._id}>
                                  <td>{dlObj.voName}</td>
                                  <td>{dlObj.lType}</td>
                                  <td>{dlObj.lName}</td>
                                  <td>{dlObj.desam}</td>
                                  <td>{dlObj.rastr}</td>
                                  <td>{dlObj.jilla}</td>  
                                  <td>{dlObj.pincode}</td>
                                  <td>{dlObj.hoda}</td>
                                  <td className='table-action m-2'>
                                    <button className='btn btn-sm success m-2'
                                      style={dlObj.hoda === 'Active' ? { background: '  #EE4B2B', color: '#fff', } : { background: '#83C374', color: '#fff', }}
                                      onClick={() => this.setState({statusModal: true, dlObj, status: dlObj.hoda, errorMsg: ''})}>{dlObj.hoda === 'Active' ? 'Inactivate' : 'Activate'}
                                    </button>
                                    <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary' onClick={() => handleShow(actions.view, dlObj._id)} ><i className='fa fa-eye'></i></a>
                                    <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary' onClick={() => handleShow(actions.edit, dlObj._id)} ><i className='fa fa-edit'></i></a>
                                    <a ><i className='fa fa-trash' onClick={() => this.deletePopUp(dlObj)}></i></a>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          {deliveryLocationListCount ?
                            <Pagination
                              className='mt-0'
                              activePage={curntPgNum}
                              deliveryLocationListCount={rLmt}
                              totalItemsCount={deliveryLocationListCount}
                              pageRangeDisplayed={5}
                              onChange={this.handleChangePage}
                            />
                            : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Off Canvas Start */}
              <Offcanvas show={show} onHide={handleClose} placement={placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={handleClose}>
                  <Offcanvas.Title>Vendor Delivery Locations {action ? ' - ' + action : ''}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.create && <VoDelLocationCreateComponent getVoDeliveryLoList ={this.getVoDeliveryLoList} rLmt={rLmt} vo={vo} handleClose={handleClose} />}
                  {action === actions.view && <VoDeLocationViewComponent recordId={recordId} />}
                  {action === actions.edit && <VoDelLocationEditComponent recordId={recordId} getVoDeliveryLoList ={this.getVoDeliveryLoList} rLmt={rLmt}  handleClose={handleClose}/>}
                </Offcanvas.Body>
              </Offcanvas>
              <VoDelLocationsComponentModel statusModal ={statusModal}status ={status} errorMsg={errorMsg} dlObj={dlObj} isDelete={isDelete} handleStatusUpdate ={this.handleStatusUpdate} handleDelete ={this.handleDelete} onStatusHide ={this.onStatusHide} onDeleteHide ={this.onDeleteHide}/>
              {/* Off Canvas End */}
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  VoDelLocationReducer: state.VoDelLocationReducer
});
const mapDistachToProps = (dispatch) => ({
  PostVoDeliveryLoList: (body, cb) => dispatch(PostVoDeliveryLoList(body, cb)),
  PutVoDeliveryLoDelete: (body, cb) => dispatch(PutVoDeliveryLoDelete(body, cb)),
  PutVoDeliveryLoStatus: (body, cb) => dispatch(PutVoDeliveryLoStatus(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VoDelLocationsComponent);
