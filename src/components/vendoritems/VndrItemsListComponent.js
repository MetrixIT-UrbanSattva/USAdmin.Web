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

import { PostVndrOrgItemsList, PutVndrItemStatusUpdate } from '../../actions/vendorItems/VendorItemsActions';
import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import VendorItemCreateComponent from './VndrItemCreateComponent';
import VndrItemsViewComponent from './VndrItemsViewComponent';
import VndrItemLocationComponent from '../../components/vndritemlocation/VndrItemLocationComponent'

class VendorItemListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      LocList: false,
      viewShow: false,
      errorMsg: '',
      crntPgNum: 1,
      placement: 'end',
      searchStr: '',
      pageLimit: 10,
      voItemsListData: [],
      voItemsListCount: 0,
      itemData: {},
      statusModal: false,
      locationShow: false,
    }
  }
  componentDidMount() {
    const { crntPgNum, searchStr, pageLimit } = this.state;
    this.getVOItemsList(crntPgNum, searchStr, pageLimit);
  };

  getVOItemsList = (crntPgNum, searchStr, pageLimit) => {
    const reqBody = { crntPgNum, searchStr, pageLimit }
    this.props.PostVndrOrgItemsList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        const resData = resObj.resData.result;
        this.setState({ voItemsListData: resData.voItemsListData, voItemsListCount: resData.voItemsListCount })
      } else {
        this.setState({ voItemsListData: [], voItemsListCount: 0 })
      }
    });
  }

  handleShow = () => {
    this.setState({ show: !this.state.show })
  }

  handleChangeLimit = (e) => {
    let pageLimit = e.target.value;
    this.setState({ pageLimit, crntPgNum: 1 });
    this.getVOItemsList(1, this.state.searchStr, pageLimit);
  }

  handleKeyInput = (e) => e.key === "Enter" && this.handleApiCall();

  hadleChangeSearchStr = (e) => {
    const searchStr = e.target.value;
    this.setState({ searchStr })
    searchStr == '' && this.getVOItemsList(this.state.crntPgNum, '', this.state.pageLimit);
  }
  hanldePrevious = () => {
    this.state.crntPgNum > 1 && this.handleChangePage(this.state.crntPgNum - 1)
  }

  handleChangePage = (crntPgNum) => {
    const { searchStr, pageLimit } = this.state;
    this.setState({ crntPgNum })
    this.getVOItemsList(crntPgNum, searchStr, pageLimit);
  }

  hanldeNext = () => {
    this.handleChangePage(this.state.crntPgNum + 1)
  }

  handleView = (itemData) => {
    this.setState({ viewShow: true, itemData })
  }

  handleClose = () => {
    this.setState({ show: false, errorMsg: '', viewShow: false, LocList: false , locationShow: false});
  }

  handleLocList = () => {
    this.setState({LocList: !this.state.LocList})
  }

  handleApiCall = () => {
    this.setState({ crntPgNum: 1, pageLimit: 10 });
    this.getVOItemsList(1, this.state.searchStr, 10);
  }

  handleChangeStatus = (itemData) => {
    if (itemData.hoda == "Active") {
      this.setState({ statusModal: true, itemData })
    } else {
      this.setState({ itemData });
      this.handleUpdateStatus("Active", itemData)
    }
  }

  handleUpdateStatus = (status, itemData) => {
    const reqBody = { id: itemData._id, status }
    this.props.PutVndrItemStatusUpdate(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ statusModal: false, itemData : {}})
        this.handleApiCall();
      } else {
        alert("Status Update Failed")
      }
    });
  }

  handleLocation = (itemData) => {
    this.setState({  locationShow: true, itemData})
  }

  render() {
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className="content">
            <div className="container-fluid p-0">
              <a className="btn btn-primary float-end mt-n1" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" onClick={this.handleShow}>
                <i className="fas fa-plus"></i> Add Product
              </a>
              <h1 className="h3 mb-3">Items Page</h1>
              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-body">
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className="row mb-3">
                          <div className="col-sm-12 col-md-6">
                            <div className="dataTables_length" id="datatables-reponsive_length">
                              <label>Show <select name="datatables-reponsive_length" aria-controls="datatables-reponsive" className="form-select form-select-sm" value={this.state.pageLimit} onChange={this.handleChangeLimit}>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className="col-sm-12 col-md-6">
                            <div id="datatables-reponsive_filter" className="dataTables_filter">
                              <label>Search: <input type="search" className="form-control form-control-sm" onKeyPress={this.handleKeyInput} onChange={this.hadleChangeSearchStr} placeholder="" aria-controls="datatables-reponsive" />
                              </label>
                              <button className="btn btn-sm btn-primary" onClick={this.handleApiCall}> <i className=" fa fa-search text-white" /></button>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className="table">
                            <thead>
                              <tr>
                                <th scope="col">Item</th>
                                <th scope="col">Vendor Organisation</th>
                                <th scope="col">Item Name</th>
                                <th scope="col">Item Code</th>
                                <th scope="col">Item Section</th>
                                <th scope="col">Item Group</th>
                                <th scope="col">Item Category</th>
                                <th scope="col">Item Sub Category</th>
                                <th scope="col">Status</th>
                                <th scope="col">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {this.state.voItemsListData.length > 0 ? this.state.voItemsListData.map((item, index) => {
                                return (
                                  <tr key={index}>
                                    <td><img src={`${item.filePath}`} alt="no-image" title="product-img" className="rounded" height={80} /></td>
                                    <td>{item.voName}</td>
                                    <td>{item.itemPeru}</td>
                                    <td>{item.itemCode}</td>
                                    <td>{item.vibagam}</td>
                                    <td>{item.samuham}</td>
                                    <td>{item.vargam}</td>
                                    <td>{item.upaVargam}</td>
                                    <td>{item.hoda}</td>
                                    <td className="table-action">
                                      <button className="btn btn-sm success m-2"
                                        style={item.hoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                                        onClick={() => this.handleChangeStatus(item)}>{item.hoda === 'Active' ? 'Inactive' : 'Active'}
                                      </button>
                                      <a className='me-2' data-bs-toggle="modal" data-bs-target="#defaultModalPrimary"><i className="fa fa-eye" onClick={() => this.handleView(item)}></i></a>
                                      <a className='me-2'  onClick={() => this.handleLocation(item)}><i className="fa fa-location-dot"></i></a>
                                    </td>
                                  </tr>
                                )
                              }
                              ) : <p className='mx-5 my-3'>No Data Found</p>}
                            </tbody>
                          </table>
                          <div className="row">
                            <div className="col-sm-12 col-md-5">
                              <div className="dataTables_info" id="datatables-reponsive_info" role="status" aria-live="polite">Showing {this.state.voItemsListData.length} of {this.state.voItemsListCount} entries</div>
                            </div>
                            <div className="col-sm-12 col-md-7">
                              <div className='dataTables_wrapper'>
                                <div className="dataTables_paginate paging_simple_numbers" id="datatables-reponsive_paginate">
                                  <ul className="pagination">
                                    <li className="paginate_button page-item active">
                                      {this.state.voItemsListCount > 0 ?
                                        <Pagination
                                          className='mt-0'
                                          activePage={this.state.crntPgNum}
                                          itemsCountPerPage={Number(this.state.pageLimit)}
                                          totalItemsCount={this.state.voItemsListCount}
                                          pageRangeDisplayed={5}
                                          onChange={this.handleChangePage}
                                        />
                                        : null}
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Vendor Item Create Component*/}
              {this.state.show && <VendorItemCreateComponent show={this.state.show} onHide={this.handleClose} handleSubmit={this.handleSubmit} handleListApiCall={this.handleApiCall} />}
              {/* Vendor Item View Component*/}
              {this.state.viewShow && <VndrItemsViewComponent viewShow={this.state.viewShow} itemId={this.state.itemData._id} onHide={this.handleClose} handleListApiCall={this.handleApiCall}/>}
            </div>
          </main>
          {this.state.locationShow && <VndrItemLocationComponent locationShow={this.state.locationShow} itemData={this.state.itemData} onHide={this.handleClose} />}
          <FooterComponent />
        </div>
        {/* Status Modal */}
        <Modal show={this.state.statusModal} onHide={() => { this.setState({ statusModal: false }) }} className='modal'>
          <Modal.Header closeButton>
            <Modal.Title>Item Status Update</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to Inactivate <b>{this.state.itemData.itemPeru}</b> ?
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
      </div>
    );
  }

}
const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => {
  return {
    PostVndrOrgItemsList: (body, cb) => dispatch(PostVndrOrgItemsList(body, cb)),
    PutVndrItemStatusUpdate: (body, cb) => dispatch(PutVndrItemStatusUpdate(body, cb)),
  };
};

export default connect(mapStateToProps, mapDistachToProps)(VendorItemListComponent);
