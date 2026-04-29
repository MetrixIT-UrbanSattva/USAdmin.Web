/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import Offcanvas from 'react-bootstrap/Offcanvas';
import { getOfferList, putOfferStatusUpdate, putOfferDelete } from '../../actions/offer/VoOffers';

import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';

import VoOfferCreateComponent from './VoOfferCreateComponent';
import VoOfferViewComponent from './VoOfferViewComponent';
import VoOfferEditComponent from './VoOfferEditComponent';

class VoOfferListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      enableDrawer: false,
      offerList: [],
      offerListCount: 0,
      recordId: '',
      status: '',
      statusModal: false,
      searchStr: '',
      actPgNum: 1,
      rLmt: 5,
      offer: {},
      errorMsg: '',
      action: '',
      actions: { crtTitle: 'Offer Create', viewTitle: 'Offer View', editTitle: 'Offer Edit' },
    }
  }

  componentDidMount = () => {
    const { actPgNum, rLmt, searchStr } = this.state;
    this.getOfferListData(actPgNum, rLmt, searchStr);
  }
  getOfferListData = (actPgNum, rLmt, searchStr) => {
    const reqBody = { actPgNum, searchStr, rLmt };
    this.props.getOfferList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ actPgNum, rLmt, searchStr, offerList: resObj.resData.result.offersList, offerListCount: resObj.resData.result.offersListCount });
      } else {
        this.setState({ actPgNum, rLmt, searchStr, offerList: [] });
      }
    })
  }

  handleRecordsLimit = (event) => {
    const rLmt = event.target.value;
    const { actPgNum, searchStr } = this.state;
    this.getOfferListData(actPgNum, rLmt, searchStr);
  }

  handlePageChange = (actPgNum) => {
    const { rLmt, searchStr } = this.state;
    this.getOfferListData(actPgNum, rLmt, searchStr);
  }

  getOfferListSearch = () => this.componentDidMount();
  handleSearchChange = (e) => {
    this.setState({ searchStr: e.target.value });
    if (e.target.value === '') {
      this.getOfferListData(this.state.actPgNum, this.state.rLmt, '')
    }
  }

  handleKeyInput = (e) => e.key === 'Enter' && this.componentDidMount();

  handleShow = (action) => this.setState({ show: true, action });

  handleClose = () => this.setState({ show: false, action: '', recordId: '' });

  hadleView = (recordId) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.viewTitle, recordId });
  }

  handleEdit = (recordId) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.editTitle, recordId });
  }

  handleOpenDrawer = () => this.setState({ enableDrawer: !this.state.enableDrawer })
  
  handleChangeStatus = (offer) => {
    if (offer.hoda == "Active") {
      this.setState({ statusModal: true, offer, status: offer.hoda, errorMsg: '' })
    } else {
      this.setState({ statusModal: true, offer, status: offer.hoda, errorMsg: '' });
    }
  }
  handleUpdateStatus = (status, offer) => {
    const reqBody = {
      recordId: offer._id,
      status
    }
    this.props.putOfferStatusUpdate(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.getOfferListData(this.state.actPgNum, this.state.rLmt, this.state.searchStr);
        this.setState({ statusModal: false })
      } else {
        this.setState({ statusModal: true, offer, errorMsg: "Status Update Is Failed" })
      }
    });
  }

  deletePopUp = (offer) => this.setState({ delete: true, offer, errorMsg: ''  })
  
  handleDelete = (offer) => {
    const reqBody = {
      recordId: offer._id
    }
    this.props.putOfferDelete(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.getOfferListData(this.state.actPgNum, this.state.rLmt, this.state.searchStr);
        this.setState({ delete: false });
      } else {
        this.setState({ delete: true, offer, errorMsg: "Offer Delete Is Failed" })
      }
    });
  }

  render() {
    const { recordId, action, actions, actPgNum, rLmt, searchStr, offerList, offerListCount, placement, show, statusModal} = this.state;
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={() => this.handleShow(actions.crtTitle)}>
                <i className='fas fa-plus'></i> Add Offers </a>
              <h1 className='h3 mb-3'>Offer</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Offer List</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select value={rLmt} onChange={this.handleRecordsLimit} name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm'>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                                <option value={30}>30</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className='col-sm-12 col-md-6'>
                            <div id='datatables-reponsive_filter' className='dataTables_filter'>
                              <label> <input type='search' className='form-control form-control-sm' placeholder='Search....' aria-controls='datatables-reponsive' value={searchStr} onChange={this.handleSearchChange} onKeyPress={this.handleKeyInput} />
                              </label><button className='btn btn-default btn-md bg-violet' onClick={this.getOfferListSearch}> Search</button>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col'>Offer Type</th>
                                <th scope='col'>Offer Name</th>
                                <th scope='col'>Offer Access Appiled</th>
                                <th scope='col'>Offer Access Name</th>
                                <th scope='col'>Offer Description</th>
                                <th scope='col'>Offer Discount % </th>
                                <th scope='col'>Offer status</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {offerList.length > 0 ? offerList.map((offer, i) => {
                                return (
                                  <tr key={offer._id}>
                                    <td>{offer.oType}</td>
                                    <td>{offer.oName}</td>
                                    <td>{offer.oAccess}</td>
                                    <td>{offer.oaName}</td>
                                    <td>{offer.oDesc}</td>
                                    <td>{offer.oDisc}</td>
                                    <td>{offer.hoda}</td>
                                    <td className='table-action'>
                                      <a className='me-2' data-bs-toggle='modal' onClick={() => this.hadleView(offer._id)}><i className='fa fa-eye'></i></a>
                                      <a className='me-2' data-bs-toggle='modal' onClick={() => this.handleEdit(offer._id)}><i className='fa fa-edit'></i></a>
                                      <a className='me-2' data-bs-toggle='modal' onClick={() => this.deletePopUp(offer)}><i className="fa fa-trash" ></i></a>
                                      <button className="btn btn-sm success m-2"
                                        style={offer.hoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                                        onClick={() => this.handleChangeStatus(offer)}>{offer.hoda === 'Active' ? 'Inactive' : 'Active'}
                                      </button>
                                    </td>
                                  </tr>
                                )
                              }) : <tr><td>No Data</td></tr>}
                            </tbody>
                          </table>
                          {this.state.offerListCount > 0 &&
                            <div>
                              <Pagination
                                activePage={actPgNum}
                                itemsCountPerPage={rLmt}
                                totalItemsCount={offerListCount}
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
                  <Offcanvas.Title>Offer {action ? ' - ' + action : ''}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.crtTitle && <VoOfferCreateComponent getOfferListData={this.getOfferListData} handleClose={this.handleClose} rLmt={rLmt} />}
                  {action === actions.viewTitle && <VoOfferViewComponent recordId={recordId} />}
                  {action === actions.editTitle && <VoOfferEditComponent recordId={recordId} getOfferListData={this.getOfferListData} handleClose={this.handleClose} rLmt={rLmt} />}
                </Offcanvas.Body>
              </Offcanvas>
              {/* Off Canvas End */}
            </div>
            <div>
              <Modal show={statusModal} onHide={() => this.setState({ statusModal: false })} className='modal-s'>
                <Modal.Header closeButton>
                  <Modal.Title>Vendor Offer Status Update</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Modal.Dialog><h1>Do You Want To Change The Status {this.state.status == 'Active' ? 'InActive' : 'Active'} ?</h1></Modal.Dialog>
                </Modal.Body>
                <Modal.Footer>
                  <p className='text-danger'>{this.state.errorMsg}</p>
                  <Button variant="primary" onClick={() => this.handleUpdateStatus(this.state.status == 'Active' ? 'InActive' : 'Active', this.state.offer)}>Yes</Button>
                  <Button variant="secondary" onClick={() => this.setState({ statusModal: false })}> Close</Button>
                </Modal.Footer>
              </Modal>
            </div>
            <div>
              <Modal show={this.state.delete} onHide={() => this.setState({ delete: false })} className='modal-s'>
                <Modal.Header closeButton>
                  <Modal.Title>vendor Offer List Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Modal.Dialog><h1>Are you want sure to delete  {this.state.offer.oType}?</h1></Modal.Dialog>
                </Modal.Body>
                <Modal.Footer>
                <p className='text-danger'>{this.state.errorMsg}</p>
                  <Button variant="primary" onClick={() => this.handleDelete(this.state.offer)}>
                    Yes
                  </Button>
                  <Button variant="secondary" onClick={() => this.setState({ delete: false })}>
                    Close
                  </Button>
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
  getOfferList: (body, cb) => dispatch(getOfferList(body, cb)),
  putOfferStatusUpdate: (body, cb) => dispatch(putOfferStatusUpdate(body, cb)),
  putOfferDelete: (body, cb) => dispatch(putOfferDelete(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(VoOfferListComponent);
;
