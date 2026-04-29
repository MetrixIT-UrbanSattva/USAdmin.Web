/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Pagination from 'react-js-pagination';

class ItemReportsTabsComponent extends Component {
  render() {
    const { rvRtngreportsList, crntPgNum, pageLimit, rvRtngreportsListCount, searchStr, reportsData, delModal } = this.props.state;
    const { handleViewReport, handleDeleteReport, handleChangeLimit, handlePageChange, hadleChangeSearchStr, handleKeyInput, handleApiCall, setStateData, deleteItmReport } = this.props;
    return (
      <div className='card-body'>
        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
          <div className='row mb-3'>
            <div className='col-sm-12 col-md-6'>
              <div className='dataTables_length' id='datatables-reponsive_length'>
                <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' onChange={handleChangeLimit}>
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
                <label>Search: <input type='search' className='form-control form-control-sm' value={searchStr} onKeyPress={handleKeyInput} onChange={hadleChangeSearchStr} placeholder='Search' aria-controls='datatables-reponsive' />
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
                    <th scope='col'>Ticket No.</th>
                    <th scope='col'>Reported Type</th>
                    <th scope='col'>Reported Message</th>
                    <th scope='col'>Reported User</th>
                    <th scope='col'>Reiview Rating Id</th>
                    <th scope='col'>Item Code</th>
                    <th scope='col'>Actions</th>
                  </tr>
                </thead>
                {rvRtngreportsList && rvRtngreportsList.length > 0 ?
                  <tbody>
                    {rvRtngreportsList.map((item, i) => {
                      return (
                        <tr key={i}>
                          <td>{item.ticketNum}</td>
                          <td>{item.reportType}</td>
                          <td>{item.reportMsg}</td>
                          <td>{item.pName}</td>
                          <td>{item.cirr}</td>
                          <td>{item.itemCode}</td>
                          <td className="table-action">
                            <a className="me-2" > <i className="fa fa-eye" title='Item Review Rating Report View' onClick={() => handleViewReport(item)}></i></a>
                            <a className="me-2" > <i className="fa fa-trash" title='Item Review Rating Report Delete' onClick={() => handleDeleteReport(item)}></i></a>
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
                  {rvRtngreportsListCount > 0 ?
                    <Pagination
                      className='mt-0'
                      activePage={crntPgNum}
                      itemsCountPerPage={pageLimit}
                      totalItemsCount={rvRtngreportsListCount}
                      pageRangeDisplayed={5}
                      onChange={handlePageChange}
                    />
                    : null}
                </li>
              </ul>
            </div>
            {/* Status Modal */}
            <Modal className='modal'>
              <Modal.Header >
                <Modal.Title>Item Review Rating Status Update</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to <b></b> <b></b> ?
                <div className='row each-row my-3'>
                  <div className='col-2'>
                    <h6 className='heading'> Notes :</h6>
                  </div>
                  <div className='col-2'>
                    <textarea className='form-control' name='validation-text'></textarea>
                  </div>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="primary">
                  No
                </Button>
                <Button variant="danger" >
                  Yes
                </Button>
              </Modal.Footer>
            </Modal>

            {/* Delete Modal */}
            <Modal show={delModal} onHide={() => setStateData({ delModal: false })} className='modal'>
              <Modal.Header closeButton>
                <Modal.Title>Item Review Rating Report Delete</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Are you sure you want to delete <b>{reportsData.pName} ?</b>
              </Modal.Body>
              <Modal.Footer>
                <Button variant='primary' onClick={() => setStateData({ delModal: false })}>
                  No
                </Button>
                <Button variant='danger' onClick={() => deleteItmReport(reportsData)}>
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

export default ItemReportsTabsComponent