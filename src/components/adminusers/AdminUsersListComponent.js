/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Pagination from 'react-js-pagination';

// import AdminUserComponent from './AdminUserCreateComponent';
import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { AdminUserCreate } from '../../containers/adminusers';
import { SidebarComponent } from '../sidebar';
import AdminUserViewComponent from './AdminUserViewComponent';
import AdminUserEditComponent from './AdminUserEditComponent';

class AdminUsersListComponent extends React.Component {
  render() {
    const { state, handleShow, handleClose, handleCloseView, getUsersList, handleChangeSearch, handleKeyInput, handleChangePage, handleChangeLimit, handleEditUser, handleViewUser, handleCloseEdit } = this.props;
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={handleShow}>
                <i className='fas fa-plus'></i> Create User
              </a>
              <h1 className='h3 mb-3'>AdminUsers List</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Sub Title</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' value={state.rLimit} onChange={handleChangeLimit}>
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
                              <label>Search: <input type='search' className='form-control form-control-sm' placeholder='Search' aria-controls='datatables-reponsive' onKeyPress={handleKeyInput} value={state.searchStr} onChange={handleChangeSearch} />
                                <span className=' bg-violet' id='inputGroup-sizing-default'> <button className='btn btn-default btn-md bg-violet' onClick={getUsersList}> Search</button></span>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col'>Name</th>
                                <th scope='col'>Short Name</th>
                                <th scope='col'>User ID</th>
                                <th scope='col'>Email</th>
                                <th scope='col'>Mobile #</th>
                                <th scope='col'>User Type</th>
                                <th scope='col'>User Role</th>
                                <th scope='col'>Status</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {state.usersList && state.usersList.map((list, index) => {
                                return (
                                  <tr key={index}>
                                    <td>{list.pName}</td>
                                    <td>{list.mName}</td>
                                    <td>{list.refUID}</td>
                                    <td>{list.emID}</td>
                                    <td>{list.mobCcNum}</td>
                                    <td>{list.uRakam}</td>
                                    <td>{list.uPatra}</td>
                                    <td>{list.uHoda}</td>
                                    <td>
                                      <a className='me-2'><i className='fa fa-edit' onClick={() => handleEditUser(list._id)}> </i></a>
                                      <a onClick={() => handleViewUser(list._id)}><i className='fa fa-eye' ></i></a>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* BEGIN primary modal */}

              <div className='paginate_button page-item active'>
                {state.usersListCount &&
                  <Pagination
                    className='mt-0'
                    activePage={state.actPgNum}
                    itemsCountPerPage={state.rLimit}
                    totalItemsCount={state.usersListCount}
                    pageRangeDisplayed={5}
                    onChange={handleChangePage}
                  />}
              </div>
              {/* END primary modal */}

              {/* Off Canvas Start */}
              <Offcanvas show={state.show} onHide={handleClose} placement={state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={handleClose}>
                  <Offcanvas.Title>Create User</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  <AdminUserCreate getUsersList={getUsersList} handleClose={handleClose} />
                </Offcanvas.Body>
              </Offcanvas>
              {/* Off Canvas End */}

              {/* Off Canvas Start */}
              <Offcanvas show={state.hide} onHide={handleCloseView} placement={state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={handleClose}>
                  <Offcanvas.Title>View User</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  <AdminUserViewComponent recordId={state.recordId} handleViewUser={handleViewUser} />
                </Offcanvas.Body>
              </Offcanvas>
              {/* Off Canvas End */}
              <Offcanvas show={state.editHide} onHide={handleCloseEdit} placement={state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={handleCloseEdit}>
                  <Offcanvas.Title>Edit User</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  <AdminUserEditComponent recordId={state.recordId} getUsersList={getUsersList} handleEditUser={handleEditUser} handleCloseEdit={handleCloseEdit} />
                </Offcanvas.Body>
              </Offcanvas>
            </div>
          </main>

          <FooterComponent />
        </div>
      </div>
    );
  }

}

export default AdminUsersListComponent;
