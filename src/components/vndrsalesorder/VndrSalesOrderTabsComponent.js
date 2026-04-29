/**setStateData
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';

import VndrSalesOrderViewComponent from './VndrSalesOrderViewComponent'

class VndrTabsComponent extends Component {
  render() {
    const { salesOrderList, salesOrderListCount, searchString, activePage, pageLimit, statusModal, itemData } = this.props.state;
    const { handleChangePage, hadleChangeSearchStr, handleKeyInput, handleChangeLimit, handleApiCall, handleChangeStatus, handleUpdateStatus, setStateData, viewShow } = this.props;
    return (
      <div>
        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
          <div className='row mb-3'>
            <div className='col-sm-12 col-md-6'>
              <div className='dataTables_length' id='datatables-reponsive_length'>
                <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' value={pageLimit} onChange={handleChangeLimit} >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select> entries </label>
              </div>
            </div>
            <div className='col-sm-12 col-md-6'>
              <div id='datatables-reponsive_filter' className='dataTables_filter'>
                <label>Search: <input type='search' className='form-control form-control-sm' value={searchString} onKeyPress={handleKeyInput} onChange={hadleChangeSearchStr} placeholder='' aria-controls='datatables-reponsive' />
                </label>
                <button className="btn btn-sm btn-primary" onClick={handleApiCall}> <i className=" fa fa-search text-white" /></button>
              </div>
            </div>
          </div>
          <div className='table-rasponsive'>
            <table className='table'>
              <thead>
                <tr>
                  <th scope='col'>Customer</th>
                  <th scope='col'>Mble Number</th>
                  <th scope='col'>Email Id</th>
                  <th scope='col'>SO NUM</th>
                  <th scope='col'>Items Count</th>
                  <th scope='col'>Ordered Date</th>
                  <th scope='col'>Status</th>
                  <th scope='col'>Offer Applied</th>
                  <th scope='col'>Pay Type</th>
                  <th scope='col'>Order val</th>
                  <th scope='col'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {salesOrderList && salesOrderList.map((list, index) => {
                  return (
                    <tr key={index}>
                      <td>{list.sodl.pName}</td>
                      <td>{list.mobCcNum}</td>
                      <td>{list.emID}</td>
                      <td>{list.soCode}</td>
                      <td>{list.soiCount}</td>
                      <td>{list.cDtStr}</td>
                      <td>{list.soHoda}</td>
                      <td>{list.oName + ' - ' + list.oCode}</td>
                      <td>{list.soPayType}</td>
                      <td>{list.soNetAmt}</td>
                      <td>
                          <a className='me-2' onClick={() => viewShow(list._id)} ><i className='fa fa-eye' ></i></a>
                        {list.soHoda === 'Placed' ?
                          <button className="btn btn-success m-2" onClick={() => handleChangeStatus(list)} >Confirmed</button>
                          : ''}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="dataTables_paginate paging_simple_numbers" id="datatables-reponsive_paginate">
            <ul className="pagination">
              <li className="paginate_button page-item active">
                {salesOrderList.length > 0 ?
                  <Pagination
                    className='mt-0'
                    activePage={activePage}
                    itemsCountPerPage={Number(pageLimit)}
                    totalItemsCount={salesOrderListCount}
                    pageRangeDisplayed={5}
                    onChange={handleChangePage}
                  />
                  : null}
              </li>
            </ul>
          </div>

          {/* Status Modal */}
          <Modal show={statusModal} onHide={() => setStateData({ statusModal: false })} className='modal'>
            <Modal.Header closeButton>
              <Modal.Title>Sales Order Status Update</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <label >Sales Order Number</label> :{itemData.soCode}<br />
              <label >Customer Name</label> :{itemData.sodl && itemData.sodl.pName}<br />
              <label >Mobile Number</label> :{itemData.mobCcNum}<br /><br />
              Are you sure you want to Confirm  ?
            </Modal.Body>
            <Modal.Footer>
              <Button variant="primary" onClick={() => setStateData({ statusModal: false })} >
                No
              </Button>
              <Button variant="danger" onClick={() => handleUpdateStatus(itemData)}>
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
          {/* Status Modal */}

        </div>
      </div>
    )
  }
}


const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  VndrSalesOrderViewComponent: (body, callback) => dispatch(VndrSalesOrderViewComponent(body, callback)),
});


export default connect(mapStateToProps, mapDistachToProps)(VndrTabsComponent);
