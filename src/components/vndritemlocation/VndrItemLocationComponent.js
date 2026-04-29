/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import { connect } from 'react-redux';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import { PostVoItemDeliveryLocationList, PostVoItemDelLocStaUpd, putVocAddressDelete } from '../../actions/vndritemlocation/VndrAddLocationActions';
import VndrItemLocationAddComponent from '../../components/vndritemlocation/VndrItemLocationAddComponent'

class VndrItemLocationComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      placement: 'end',
      itemData: this.props.itemData,
      itemId: this.props.itemData._id,
      searchStr: '',
      unitsData: [],
      deleteAddressModal: false,
      deliveryLoc: [],
      location: {},
      statusModal: false,
      recordId: '',
      createShow: false,
      show: false,
      vndrLocation: {},
      addItemLoc: '',
      curntPgNum: 1,
      rLmt: 10,
      locId: '',
      vndrOrg: '',
      vndrName: '',
      vndrCode: '',
      status: '',
      crntPgNum: 1,
      pageLimit: 10,
      errorMsg: ''
    }
  }

  componentDidMount = () => {
    this.vndItmLocList()
  }
  
  vndItmLocList = () => {
    const itemId = this.props.itemData._id
    const reqBody = { itemId }
    this.props.PostVoItemDeliveryLocationList(reqBody, (resObj) => {
      if(resObj.status == '200') {
        this.setState({ deliveryLoc: resObj.resData.result })
      } else {
        this.setState({ deliveryLoc: []})
      }
    });
  }

  handleSearch = (e) => {
    const value = e.target.value
    if (value && value.length > 0) {
      const { deliveryLoc } = this.state;
      const results = deliveryLoc.filter((user) => {
        return user.lName.toLowerCase().includes(value.toLowerCase()) ||
          user.lType.toLowerCase().includes(value.toLowerCase()) ||
          user.desam.toLowerCase().includes(value.toLowerCase()) ||
          user.rastr.toLowerCase().includes(value.toLowerCase()) ||
          user.jilla.toLowerCase().includes(value.toLowerCase()) ||
          user.hoda.toLowerCase().includes(value.toLowerCase())
      });
      this.setState({ deliveryLoc: results })
    }
  }

  handleChangeStatus = (location) => {
    if (location.hoda == "Active") {
      this.setState({ statusModal: true, location })
    } else {
      this.setState({ statusModal: true, location });
    }
  }

  handleUpdateStatus = (status, location) => {
    const reqBody = { id: location._id, status }
    this.props.PostVoItemDelLocStaUpd(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ statusModal: false })
        this.componentDidMount();
      } else {
        alert("Status Update Failed")
      }
    });
  }

  handleClose = () => {
    this.setState({ deleteAddressModal: false, statusModal: false, createShow: false, show: false })
  }

  handleDelete = () => {
    const reqBody = { recordId: this.state.recordId }
    this.props.putVocAddressDelete(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.componentDidMount()
        this.setState({ deleteAddressModal: false })
      }
    });
  }

  deleteAddress = (location) => {
    const recordId = location._id;
    this.setState({ recordId, deleteAddressModal: true, location })
  }

  handleLocList = () => {
    this.setState({ createShow: true })
  }

  handleShow = () => {
    this.setState({ show: !this.state.show });
  }

  render() {
    const { placement, itemData, deliveryLoc, status } = this.state;
    return (
      <div>
        <Offcanvas show={this.props.locationShow} onHide={this.props.onHide} placement={placement} className="me-2">
          <Offcanvas.Header closeButton onClick={this.props.onHide}>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className='wrapper'>
              <div className='main'>
                <h2 style={{ textAlign: "center" }}>Item Delivery Location Details</h2>
                <div className='row'>
                  <div className='col-sm-6'>
                  </div>
                  <div className='col-sm-6'>
                    <a className="btn btn-primary float-end mt-n1" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" onClick={this.handleLocList}>
                      <i className="fas fa-plus"></i> Add Location
                    </a>
                  </div>
                </div>
                <main className='content'>
                  <div className='container-fluid p-0'>
                    <div className='card-body'>
                      <div className='row'>
                        <div className='col-sm-4'>
                          <div className='mb-3'>
                            <label for='form-label' className='form-label'><h4>Item</h4></label>
                            <div className='col-4 mb-3'>
                              <img src={itemData.filePath} alt="no-image" title="product-img" className="rounded m-2" height={90} />
                            </div>
                          </div>
                        </div>
                        <div className='col-sm-4'>
                          <div className='mb-3'>
                            <label for='form-label' className='form-label'><h4> Item Name</h4></label>
                            <input type='text' className='form-control' value={itemData.itemPeru} disabled />
                          </div>
                        </div>
                        <div className='col-sm-4'>
                          <div className='mb-3'>
                            <label for='form-label' className='form-label'><h4> Units</h4></label>
                            <input type='text' className='form-control' value={itemData.units} disabled />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='row'>
                    <div className='col-12'>
                      <div className='card'>
                        <div className='card-header'>
                          <h5 className='card-title mb-0'><span style={{ fontWeight: 'bold' }}>Item Delivery Location Details</span></h5>
                        </div>
                        <div className='card-body'>
                          <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                            <div className="col-sm-12 col-md-12">
                              <div id="datatables-reponsive_filter" className="dataTables_filter">
                                <label>Search:<input type="search" className="form-control form-control-sm" placeholder="" aria-controls="datatables-reponsive" onChange={this.handleSearch} />
                                </label>
                              </div>
                            </div>
                            <div className='table-rasponsive'>
                              <table className='table'>
                                <thead>
                                  <tr>
                                    <th scope='col'>Location Name</th>
                                    <th scope='col'>Location Type</th>
                                    <th scope='col'>Country</th>
                                    <th scope='col'>State</th>
                                    <th scope='col'>District</th>
                                    <th scope='col'>Pincode</th>
                                    <th scope='col'>Status</th>
                                    <th scope='col'>Actions</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {deliveryLoc.length > 0 && deliveryLoc.map((location, i) => {
                                    return (<tr>
                                      <td>{location.lName}</td>
                                      <td>{location.lType}</td>
                                      <td>{location.desam}</td>
                                      <td>{location.rastr}</td>
                                      <td>{location.jilla}</td>
                                      <td>{location.pincode}</td>
                                      <td>{location.hoda}</td>
                                      <td className="table-action">
                                        <button className="btn btn-sm success m-2"
                                          style={location.hoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                                          onClick={() => this.setState({ statusModal: true, location, status: location.hoda, errorMsg: '' })}>{location.hoda === 'Active' ? 'Inactivate' : 'Activate'}
                                        </button>
                                        <a ><i className="fa fa-trash" title='Delete' onClick={() => this.deleteAddress(location)}></i></a>
                                      </td>
                                    </tr>)
                                  }
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
        {/* Status Update */}
        <Modal show={this.state.statusModal} onHide={this.handleClose} className='modal'>
          <Modal.Header closeButton>
            <Modal.Title>Item Status Update {status == 'Active' ? 'Inactivation' : 'Activation'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div>
              <img src={itemData.filePath} alt="no-image" title="product-img" className="rounded m-2" height={90} />
              <label className="col-4" ><b>{this.state.location.itemPeru}</b></label>
              <label className="col-4"><b>{this.state.location.lType + '-' + this.state.location.lName}</b></label>
            </div>
            Do You Want To Change The Status To: {status == 'Active' ? 'Inactive' : 'Active'} <b>{this.state.location.itemPeru + '-' + this.state.location.lName}</b> ?
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={this.handleClose}>
              No
            </Button>
            <Button variant="danger" onClick={() => this.handleUpdateStatus(this.state.location.hoda == 'Active' ? 'Inactive' : 'Active', this.state.location)}>
              Yes
            </Button>
          </Modal.Footer>
        </Modal>
        {/* Delete Address*/}
        <Modal show={this.state.deleteAddressModal} onHide={this.handleClose} className='modal'>
          <Modal.Header closeButton>
            <Modal.Title>Item Status Update</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div>
              <img src={itemData.filePath} alt="no-image" title="product-img" className="rounded m-2" height={90} />
              <label className="col-4" >{this.state.location.itemPeru}</label>
              <label className="col-4"><b>{this.state.location.lType + '-' + this.state.location.lName}</b></label>
            </div>
            Are you sure you want to Delete <b>{this.state.location.itemPeru + ' ' + this.state.location.lName}</b> ?
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={this.handleClose}>
              No
            </Button>
            <Button variant="danger" onClick={this.handleDelete}>
              Yes
            </Button>
          </Modal.Footer>
        </Modal>
        <Modal show={this.state.createShow} className='modal-xl'>
          <Modal.Header closeButton onClick={this.handleClose}>
          </Modal.Header>
          <Modal.Body >
            <VndrItemLocationAddComponent itemData={this.state.itemData} createShow={this.state.createShow} vndItmLocList={this.vndItmLocList} handleClose={this.handleClose} />
          </Modal.Body>
          <Modal.Footer>
          </Modal.Footer>
        </Modal>
      </div>
    );
  }
}

const mapStateToProps = () => ({});

const mapDistachToProps = (dispatch) => ({
  PostVoItemDeliveryLocationList: (body, cb) => dispatch(PostVoItemDeliveryLocationList(body, cb)),
  PostVoItemDelLocStaUpd: (body, cb) => dispatch(PostVoItemDelLocStaUpd(body, cb)),
  putVocAddressDelete: (body, cb) => dispatch(putVocAddressDelete(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VndrItemLocationComponent);
