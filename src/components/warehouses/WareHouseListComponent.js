/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Pagination from 'react-js-pagination';
import Button from 'react-bootstrap/Button';
import { Modal } from "react-bootstrap";

import FooterComponent from '../../components/footer/FooterComponent';
import HeaderComponent from '../../components/header/HeaderComponent';
import { SidebarComponent } from '../../components/sidebar';
import WarehouseCreateComponent from '../../components/warehouses/WareHouseCreateComponent';
import WarehouseViewComponent from '../../components/warehouses/WareHouseViewComponent';
import WarehouseEditComponent from '../../components/warehouses/WareHouseEditComponent';
import { postWarehouseList, PutWarehouseDelete, PostWarehouseStaUpd } from '../../actions/vowh/VoWarehouseActions';

class WarehouseListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      actPgNum: 1,
      searchStr: '',
      rLimit: 10,
      warehousesCount: 0,
      warehousesList: [],
      viewData: {},
      editData: {},
      itemData: {},
      action: '',
      DeleteModal: false,
      statusModal: false,
      errorMsg: '',
      id: '',
      actions: { viewTitle: 'WareHouse View', editTitle: 'User Edit', createTitle: 'WareHouse Create' },
    }
  }

  componentDidMount() {
    const { actPgNum, searchStr, rLimit } = this.state;
    this.getWarehouseList(actPgNum, searchStr, rLimit);
  };

  getWarehouseList = (actPgNum, searchStr, rLimit) => {
    const reqBody = { actPgNum, rLimit, searchStr }
    this.props.postWarehouseList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ warehousesList: resObj.resData.result.warehousesList, warehousesCount: resObj.resData.result.warehousesCount })
      } else {
        this.setState({ warehousesList: [], warehousesCount: 0 })
      }
    });
  }

  handleShow = (action) => {
    this.setState({ show: !this.state.show, action })
  }
  handleChangeLimit = (e) => {
    let rLimit = e.target.value;
    this.setState({ rLimit, actPgNum: 1 });
    this.getWarehouseList(this.state.actPgNum, this.state.searchStr, rLimit);
  }
  handleClose = () => {
    this.setState({ show: false, viewShow: false, action: "", errorMsg: '' });
  }
  handleKeyInput = (e) => e.key === "Enter" && this.handleApiCall();

  handleChangeSearchStr = (e) => {
    const searchStr = e.target.value;
    this.setState({ searchStr })
    searchStr == '' && this.getWarehouseList(this.state.actPgNum, '', this.state.rLimit);
  }
  handleApiCall = () => {
    this.getWarehouseList(this.state.actPgNum, this.state.searchStr, this.state.rLimit)
  }
  handleChangePage = (actPgNum) => {
    this.setState({ actPgNum })
    this.getWarehouseList(actPgNum, this.state.searchStr, this.state.rLimit)
  }
  handleCreateShow = () => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.createTitle });
  }
  handleViewShow = (item) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.viewTitle, viewData: item });
  }
  handleStatusModal = (itemData) => {
    if (itemData.gHoda == "Active") {
      this.setState({ statusModal: true, itemData })
    } else {
      this.setState({ itemData });
      this.handleUpdateStatus("Active", itemData)
    }
  }
  handleUpdateStatus = (status, itemData) => {
    const reqBody = { id: itemData._id, status }
    this.props.PostWarehouseStaUpd(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const { actPgNum, searchStr, rLimit } = this.state;
        this.getWarehouseList(actPgNum, searchStr, rLimit);
        this.setState({ statusModal: false, itemData: {} })
      } else {
        alert("Status Update Failed")
      }
    });
  }

  handleDelete = (item) => {
    const id = item._id
    this.setState({ DeleteModal: true, id })
  }
  handleDeleteModal = (id) => {
    const reqBody = { id }
    this.props.PutWarehouseDelete(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const { actPgNum, searchStr, rLimit } = this.state;
        this.getWarehouseList(actPgNum, searchStr, rLimit);
        this.setState({ DeleteModal: false })
      } else if (resObj.status == '201') {
        this.setState({ DeleteModal: true, errorMsg: resObj.message })
      }
    });
  }

  handleEdit = (item) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.editTitle, editData: item });
  }

  render() {
    const { action, actions } = this.state
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className="content">
            <div className="container-fluid p-0">
              <a className="btn btn-primary float-end mt-n1" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" onClick={this.handleCreateShow}>
                <i className="fas fa-plus"></i> Add warehouse
              </a>
              <h1 className="h3 mb-3">Warehouse List Page</h1>
              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-body">
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className="row mb-3">
                          <div className="col-sm-12 col-md-6">
                            <div className="dataTables_length" id="datatables-reponsive_length">
                              <label>Show <select name="datatables-reponsive_length" aria-controls="datatables-reponsive" className="form-select form-select-sm" value={this.state.rLimit} onChange={this.handleChangeLimit} >
                                <option value="1">1</option>
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className="col-sm-12 col-md-6">
                            <div id="datatables-reponsive_filter" className="dataTables_filter">
                              <label>Search: <input type="search" className="form-control form-control-sm" placeholder="Search Here" aria-controls="datatables-reponsive" onKeyPress={this.handleKeyInput} onChange={this.handleChangeSearchStr} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className="table">
                            <thead>
                              <tr>
                                <th scope="col">Vendor Name</th>
                                <th scope="col">BranchName/BranchCode</th>
                                <th scope="col">WareHouse Name</th>
                                <th scope="col">WareHouse Code</th>
                                <th scope="col">WareHouse Location</th>
                                <th scope="col">Status</th>
                                <th scope="col">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {this.state.warehousesList.length > 0 ? this.state.warehousesList.map((item, index) => {
                                return (
                                  <tr key={index}>
                                    <td>{item.voName}</td>
                                    <td>{item.sName + " " + '/' + " " + item.sCode}</td>
                                    <td>{item.giddangi}</td>
                                    <td>{item.gCode}</td>
                                    <td>{item.lName}</td>
                                    <td>{item.gHoda}</td>
                                    <td className="table-action">
                                      <a className='me-2'  ><i className="fa fa-eye" title='Ware House View' onClick={() => this.handleViewShow(item)}></i></a>
                                      <a className='me-2' data-bs-toggle="modal" data-bs-target="#defaultModalPrimary" onClick={() => this.handleEdit(item)}><i className="fa fa-edit"></i></a>
                                      <a onClick={() => this.handleDelete(item)} ><i className="fa fa-trash" ></i></a>
                                      <button className="btn btn-sm success m-2"
                                        style={item.gHoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                                        onClick={() => this.handleStatusModal(item)}>{item.gHoda === 'Active' ? 'Inactive' : 'Active'}
                                      </button>
                                    </td>
                                  </tr>
                                )
                              }
                              ) : <p className='mx-5 my-3'>No Data Found</p>}
                            </tbody>
                            <div className="row">
                              <div className="col-sm-12 col-md-5">
                                <div className="dataTables_info" id="datatables-reponsive_info" role="status" aria-live="polite">Showing {this.state.warehousesList.length} of {this.state.warehousesCount} entries</div>
                              </div>
                              <div className="col-sm-12 col-md-7">
                                <Pagination
                                  activePage={this.state.actPgNum}
                                  itemsCountPerPage={Number(this.state.rLimit)}
                                  totalItemsCount={this.state.warehousesCount}
                                  pageRangeDisplayed={5}
                                  onChange={this.handleChangePage}
                                  activeLinkClass='active-a-item'
                                />
                              </div>
                            </div>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* BEGIN Status Update modal */}
              <Modal show={this.state.statusModal} onHide={() => { this.setState({ statusModal: false }) }} className='modal'>
                <Modal.Header closeButton>
                  <Modal.Title>WareHouse Status Update</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  Are you sure you want to update status to <b>{this.state.itemData.gHoda == 'Active' ? 'Inactive' : 'Active'}</b> ?
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="primary" onClick={() => { this.setState({ statusModal: false }) }}>
                    No
                  </Button>
                  <Button variant="danger" onClick={() => this.handleUpdateStatus('Inactive', this.state.itemData)}>
                    Yes
                  </Button>
                </Modal.Footer>
              </Modal>
              {/* END Status Update modal */}
              {/* BEGIN Delete modal */}
              <Modal show={this.state.DeleteModal} onHide={() => { this.setState({ DeleteModal: false, errorMsg: '' }) }} className='modal'>
                <Modal.Header closeButton>
                  <Modal.Title>WareHouse  Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  Are you sure you want to delete warehouse<b>{this.state.itemData == null}</b> ?
                </Modal.Body>

                <Modal.Footer>
                  <div className='text-danger'>
                    <p >{this.state.errorMsg}</p>
                  </div>
                  <Button variant="primary" onClick={() => { this.setState({ DeleteModal: false, errorMsg: '' }) }}>
                    No
                  </Button>
                  <Button variant="danger" onClick={() => this.handleDeleteModal(this.state.id)}>
                    Yes
                  </Button>
                </Modal.Footer>
              </Modal>
              {/* END Delete modal */}
              {/* Off Canvas Start */}
              <Offcanvas show={this.state.show} onHide={this.handleClose} placement={this.state.placement} className="me-2">
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Offcanvas</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.viewTitle && <WarehouseViewComponent viewData={this.state.viewData} />}
                  {action === actions.editTitle && <WarehouseEditComponent getWarehouseList={this.getWarehouseList} editData={this.state.editData} handleClose={this.handleClose} />}
                  {action === actions.createTitle && <WarehouseCreateComponent listFunction={this.getWarehouseList} handleClose={this.handleClose} rLmt={this.state.rLimit} actPgNum={this.state.actPgNum} show={this.state.show} />}
                </Offcanvas.Body>
              </Offcanvas>
              {/* Off Canvas End */}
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
  postWarehouseList: (body, cb) => dispatch(postWarehouseList(body, cb)),
  PutWarehouseDelete: (body, cb) => dispatch(PutWarehouseDelete(body, cb)),
  PostWarehouseStaUpd: (body, cb) => dispatch(PostWarehouseStaUpd(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(WarehouseListComponent);