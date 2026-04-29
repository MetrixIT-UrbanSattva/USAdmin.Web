/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import { connect } from 'react-redux';
import React, { Component } from 'react';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import ItmRvwRtngViewComponent from './ItemReviewRatingsViewComponent';
import ItemReviewRatingEditComponent from './ItemReviewRatingsEditComponent';

class ItemReviewRatingTabsComponent extends Component {
  render() {
    const data = this.props.itemRevData
    const { itemsCount, searchString, key, pageLimit, activePage, statusModal, itemData, delModal, ItmRvwList, notes} = this.props.state;
    const { hadleChangeSearchStr, handleKeyInput, handleChangeLimit, handleApiCall, handlePageChange, handleViewShow, handleUpdateShow, handleChangeStatus, handleUpdateStatus, setStateData, handleDelete, deleteItmRvw } = this.props;
    return (
      <div className='card-body'>
        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
          <div className='row mb-3'>
            <div className='col-sm-12 col-md-6'>
              <div className='dataTables_length' id='datatables-reponsive_length'>
                <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' value={pageLimit} onChange={handleChangeLimit}>
                  <option value='1'>1</option>
                  <option value='5'>5</option>
                  <option value='10'>10</option>
                  <option value='25'>25</option>
                  <option value='50'>50</option>
                  <option value='100'>100</option>
                </select> entries </label>
              </div>
            </div>
            <div className='col-sm-12 col-md-6'>
              <div id='datatables-reponsive_filter' className='dataTables_filter'>
                <label>Search: <input type='search' className='form-control form-control-sm' value={searchString} onKeyPress={handleKeyInput} onChange={hadleChangeSearchStr} placeholder='Search' aria-controls='datatables-reponsive' />
                </label>
                <button className="btn btn-sm btn-primary" onClick={handleApiCall}> <i className=" fa fa-search text-white" /></button>
              </div>
            </div>
          </div>
          <div className='table-rasponsive'>
            <div>
              <table className='table'>
                <thead>
                  <tr>
                    <th scope='col'>Vendor Name</th>
                    <th scope='col'>Customers</th>
                    <th scope='col'>Mobile Num</th>
                    <th scope='col'>Email-Id</th>
                    <th scope='col'>Order Number</th>
                    <th scope='col'>Order Item</th>
                    <th scope='col'>Order Item Num</th>
                    <th scope='col'>Rating</th>
                    <th scope='col'>Status</th>
                    <th scope='col'>hCount</th>
                    <th scope='col'>Actions</th>
                  </tr>
                </thead>
                {data && data.length > 0 ? <tbody>
                  {data && data.map((list, i) => {
                    return (
                      <tr key={i}>
                        <td>{list.voName}</td>
                        <td>{list.pName}</td>
                        <td>{list.mobCcNum}</td>
                        <td>{list.emID}</td>
                        <td>{list.soCode}</td>
                        <td>{list.item}</td>
                        <td>{list.soiCode}</td>
                        <td>{list.rating}</td>
                        <td>{list.hoda}</td>
                        <td>{list.hCount}</td>
                        <td className="table-action">
                          {list.hoda == "New" ? <button className="btn btn-sm success m-2" style={{ background: '#0d6efd', color: '#fff', }} onClick={() => handleChangeStatus(list, 'Assigned')}>Assigned</button> : ''}
                          {list.hoda == "New" || list.hoda == "Assigned" ? <button className="btn btn-sm success m-2" style={{ background: '#0d6efd', color: '#fff', }} onClick={() => handleChangeStatus(list, 'Inprocess')}>Inprocess</button> : ''}
                          {list.hoda == "Inprocess" ? <button className="btn btn-sm success m-2" style={{ background: '#0d6efd', color: '#fff', }} onClick={() => handleChangeStatus(list, 'Esculated')}>Esculated</button> : ''}
                          {list.hoda == "New" || list.hoda == "Assigned" || list.hoda == "Inprocess" || list.hoda == "Esculated" || list.hoda == "Rejected" ? <button className="btn btn-sm success m-2" style={{ background: '#83c374', color: '#fff', }} onClick={() => handleChangeStatus(list, 'Approved')}>Approved</button> : ''}
                          {list.hoda == "New" || list.hoda == "Assigned" || list.hoda == "Inprocess" || list.hoda == "Esculated" || list.hoda == "Approved" ? <button className="btn btn-sm success m-2" style={{ background: '	#EE4B2B', color: '#fff', }} onClick={() => handleChangeStatus(list, 'Rejected')}>Rejected</button> : ''}

                          <a className='me-2'  ><i className="fa fa-eye" title='Item Review Rating View' onClick={() => handleViewShow(list._id)}></i></a>
                          <a className='me-2' data-bs-toggle="modal" data-bs-target="#defaultModalPrimary"><i className="fa fa-edit" title='Item Review Rating Update' onClick={() => handleUpdateShow(list)}></i></a>
                          <a ><i className="fa fa-trash" onClick={() => handleDelete(list)}></i></a>
                        </td>
                      </tr>
                    )
                  })}
                </tbody> : <div className='text-center'>No Data</div>}
              </table>
            </div>
            <div className="dataTables_paginate paging_simple_numbers" id="datatables-reponsive_paginate">
              <ul className="pagination">
                <li className="paginate_button page-item active">
                  {itemsCount > 0 ?
                    <Pagination
                      className='mt-0'
                      activePage={activePage}
                      itemsCountPerPage={pageLimit}
                      totalItemsCount={itemsCount}
                      pageRangeDisplayed={5}
                      onChange={handlePageChange}
                    />
                    : null}
                </li>
              </ul>
            </div>
            {/* Status Modal */}
            <Modal show={statusModal} onHide={() => { setStateData({ statusModal: false }) }} className='modal'>
              <Modal.Header closeButton>
                <Modal.Title>Item Review Rating Status Update</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to <b>{key}</b> <b>{itemData.pName}</b> ?
                <div className='row each-row my-3'>
                  <div className='col-2'>
                    <h6 className='heading'>{key} Notes :</h6>
                  </div>
                  <div className='col-2'>
                    <textarea className='form-control' value={notes} onChange={(e) => setStateData({ notes: e.target.value})} name='validation-text'></textarea>
                  </div>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="primary" onClick={() => { setStateData({ statusModal: false }) }}>
                  No
                </Button>
                <Button variant="danger" onClick={() => handleUpdateStatus(key, itemData)}>
                  Yes
                </Button>
              </Modal.Footer>
            </Modal>

            {/* Delete Modal */}
            <Modal show={delModal} onHide={() => setStateData({ delModal: false })} className='modal'>
              <Modal.Header closeButton>
                <Modal.Title>Item Review Rating Delete</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to delete <b>{ItmRvwList.pName} ?</b>
              </Modal.Body>
              <Modal.Footer>
                <Button variant='primary' onClick={() => setStateData({ delModal: false })}>
                  No
                </Button>
                <Button variant='danger' onClick={() => deleteItmRvw(ItmRvwList)}>
                  Yes
                </Button>
              </Modal.Footer>
            </Modal>

            <div>
            </div>
          </div>

        </div >
      </div>
    )
  }
}
const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  ItmRvwRtngViewComponent: (body, cb) => dispatch(ItmRvwRtngViewComponent(body, cb)),
  ItemReviewRatingEditComponent: (body, cb) => dispatch(ItemReviewRatingEditComponent(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItemReviewRatingTabsComponent);