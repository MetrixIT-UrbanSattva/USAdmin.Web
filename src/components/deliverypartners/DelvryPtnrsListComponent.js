/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import FooterComponent from '../../components/footer/FooterComponent';
import HeaderComponent from '../../components/header/HeaderComponent';
import { SidebarComponent } from '../../components/sidebar';

class DelvryPtnrsListComponent extends React.Component {
  render() {
    const { deliveryPrtnrsListData, deliveryPrtnrsListCount, searchString, activePage, pageLimit, statusModal, itemData, delModal, dpList } = this.props.state;
    const { handlePageChange, handleShow, hadleChangeSearchStr, setStateData, handleApiCall, handleKeyInput, handleChangeLimit, handleChangeStatus, handleUpdateStatus, handleDelete, deleteDpartner } = this.props;
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className="content">
            <div className="container-fluid p-0">
              <a className="btn btn-primary float-end mt-n1" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" onClick={handleShow}>
                <i className="fas fa-plus"></i> Add Product
              </a>
              <h1 className="h3 mb-3">Delivery Partners List</h1>
              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-header">
                      <h5 className="card-title mb-0">Sub Title</h5>
                    </div>
                    <div className="card-body">
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className="rocartDataw mb-3">
                          <div className="col-sm-12 d-flex justify-content-between">
                            <div className='col-md-6'>
                              <div className="dataTables_length" id="datatables-reponsive_length">
                                <label>Show <select name="datatables-reponsive_length" aria-controls="datatables-reponsive" className="form-select form-select-sm" value={pageLimit} onChange={handleChangeLimit}>
                                  <option value="1">1</option>
                                  <option value="2">2</option>
                                  <option value="10">10</option>
                                  <option value="25">25</option>
                                  <option value="50">50</option>
                                  <option value="100">100</option>
                                </select> entries </label>
                              </div>
                            </div>
                            <div className='col-md-6'>
                              <div id="datatables-reponsive_filter" className="dataTables_filter">
                                <label>Search: <input type="search" className="form-control form-control-sm" value={searchString} onKeyPress={handleKeyInput} onChange={hadleChangeSearchStr} placeholder="Search" aria-controls="datatables-reponsive" />
                                </label>
                                <button className="btn btn-sm btn-primary" onClick={handleApiCall}> <i className=" fa fa-search text-white" /></button>
                              </div>
                            </div>
                          </div>
                          <div className='table-rasponsive'>
                            <table className="table">
                              <thead>
                                <tr>
                                  <th scope="col">Vo Name</th>
                                  <th scope="col">Vo Code</th>
                                  <th scope="col">Mob Num</th>
                                  <th scope="col">User ID</th>
                                  <th scope="col">cUser Name</th>
                                  <th scope="col">Status</th>
                                  <th scope="col">Action</th>

                                </tr>
                              </thead>
                              {deliveryPrtnrsListData.length > 0 ? <tbody>
                                {deliveryPrtnrsListData.map((list, i) => {
                                  return (
                                    <tr key={i}>
                                      <td>{list.voName}</td>
                                      <td>{list.voCode}</td>
                                      <td>{list.mobNum}</td>
                                      <td>{list.refUID}</td>
                                      <td>{list.pName}</td>
                                      <td>{list.uHoda}</td>
                                      <td className="table-action">
                                        <button className="btn btn-sm success m-2"
                                          style={list.uHoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                                          onClick={() => handleChangeStatus(list)}>{list.uHoda === 'Active' ? 'Inactive' : 'Active'}
                                        </button>
                                        <a ><i className="fa fa-trash" onClick={() => handleDelete(list)}></i></a>
                                      </td>
                                    </tr>
                                  )
                                })}
                              </tbody> : <div className='text-center'>No Data</div>}
                            </table>
                            <div>
                              {deliveryPrtnrsListData && deliveryPrtnrsListData.length > 0 ?
                                <div>
                                  <Pagination
                                    activePage={activePage}
                                    itemsCountPerPage={Number(pageLimit)}
                                    totalItemsCount={deliveryPrtnrsListCount}
                                    pageRangeDisplayed={5}
                                    onChange={handlePageChange}
                                  />
                                </div>
                                : null}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal fade" id="defaultModalPrimary" tabIndex="-1" role="dialog" aria-hidden="true">
                  <div className="modal-dialog" role="document">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Default modal</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                      </div>
                      <div className="modal-body m-3">
                        <p className="mb-0">Use Bootstrap’s JavaScript modal plugin to add dialogs to your site for lightboxes, user notifications, or completely custom content.</p>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" className="btn btn-primary">Save changes</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          {/* Delete Modal */}
          <Modal show={delModal} onHide={() => setStateData({ delModal: false })} className='modal'>
            <Modal.Header closeButton>
              <Modal.Title>Delivery Partner Delete</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Are you sure you want to delete <b>{dpList.pName} ?</b> 
            </Modal.Body>
            <Modal.Footer>
              <Button variant='primary' onClick={() => setStateData({ delModal: false })}>
                No
              </Button>
              <Button variant='danger' onClick={() => deleteDpartner(dpList)}>
                Yes
              </Button>
            </Modal.Footer>
          </Modal>

         {/* Status Modal */}
          <Modal show={statusModal} onHide={() => { setStateData({ statusModal: false }) }} className='modal'>
            <Modal.Header closeButton>
              <Modal.Title>Delivery Partner Status Update</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Are you sure you want to Inactivate <b>{itemData.pName}</b> ?
            </Modal.Body>
            <Modal.Footer>
              <Button variant="primary" onClick={() => { setStateData({ statusModal: false }) }}>
                No
              </Button>
              <Button variant="danger" onClick={() => handleUpdateStatus('Inactive', itemData)}>
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
          <FooterComponent />
        </div>
      </div>
    );
  }

}
export default DelvryPtnrsListComponent;

