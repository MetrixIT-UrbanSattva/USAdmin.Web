/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Form from 'react-bootstrap/Form';
import DatePicker from 'react-datepicker';
import Accordion from 'react-bootstrap/Accordion';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Button from 'react-bootstrap/Button';



import FooterComponent from '../../components/footer/FooterComponent';
import HeaderComponent from '../../components/header/HeaderComponent';
import { SidebarComponent } from '../../components/sidebar';

import hashHistory from '../../hashHistory';



class ProductsPage extends React.Component {
  constructor(props){
    super(props);
    this.state= {
      show: false,
      placement: 'end',
      enableDrawer: false
    }

  }

  handleShow = () => {
    this.setState({show: !this.state.show})
  }
  handleClose = () => {
    this.setState({show: false});
  }

  handleOpenDrawer = () => {
    this.setState({
      enableDrawer: !this.state.enableDrawer
    })
  }

  render() {
    return (
      <div className='wrapper'>
         {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a  className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={this.handleShow}>
                <i className='fas fa-plus'></i> Add Product
              </a>
               {/* <Button variant='primary' onClick={this.handleShow}>
                 Launch
               </Button> */}
              <h1 className='h3 mb-3'>Products Page</h1>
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
                              <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm'>
                                  <option value='10'>10</option>
                                  <option value='25'>25</option>
                                  <option value='50'>50</option>
                                  <option value='100'>100</option>
                                </select> entries </label>
                            </div>
                          </div>
                          <div className='col-sm-12 col-md-6'>
                            <div id='datatables-reponsive_filter' className='dataTables_filter'>
                              <label>Search: <input type='search' className='form-control form-control-sm' placeholder='' aria-controls='datatables-reponsive' />
                              </label>
                            </div>
                          </div>
                    </div>
                    <div className='table-rasponsive'>
                    <table className='table'>
										<thead>
											<tr>
												<th scope='col'>#</th>
												<th scope='col'>Heading</th>  
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
												<th scope='col'>Heading</th>
                        <th scope='col'>Actions</th>
											</tr>
										</thead>
										<tbody>
											<tr>
												<th scope='row'>1</th>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
                        <td className='table-action'>
                        <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-edit'></i></a>
												<a ><i className='fa fa-trash'></i></a>
											</td>
											</tr>
											<tr>
												<th scope='row'>2</th>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
                        <td className='table-action'>
                          <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-edit'></i></a>
                          <a ><i className='fa fa-trash'></i></a>
                        </td>
											</tr>
											<tr>
												<th scope='row'>3</th>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
												<td>Cell</td>
                        <td className='table-action'>
                          <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-edit'></i></a>
                          <a ><i className='fa fa-trash'></i></a>
                        </td>
											</tr>
										</tbody>
									</table>
                  </div>
                  <div className='row'>
                    <div className='col-sm-12 col-md-5'>
                      <div className='dataTables_info' id='datatables-reponsive_info' role='status' aria-live='polite'>Showing 1 to 10 of 57 entries</div>
                    </div>
                    <div className='col-sm-12 col-md-7'>
                      <div className='dataTables_paginate paging_simple_numbers' id='datatables-reponsive_paginate'>
                        <ul className='pagination'>
                          <li className='paginate_button page-item previous disabled' id='datatables-reponsive_previous'>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='0' tabIndex='0' className='page-link'>Previous</a>
                          </li>
                          <li className='paginate_button page-item active'>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='1' tabIndex='0' className='page-link'>1</a>
                          </li>
                          <li className='paginate_button page-item '>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='2' tabIndex='0' className='page-link'>2</a>
                          </li>
                          <li className='paginate_button page-item '>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='3' tabIndex='0' className='page-link'>3</a>
                          </li>
                          <li className='paginate_button page-item '>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='4' tabIndex='0' className='page-link'>4</a>
                          </li>
                          <li className='paginate_button page-item '>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='5' tabIndex='0' className='page-link'>5</a>
                          </li>
                          <li className='paginate_button page-item '>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='6' tabIndex='0' className='page-link'>6</a>
                          </li>
                          <li className='paginate_button page-item next' id='datatables-reponsive_next'>
                            <a href='#' aria-controls='datatables-reponsive' data-dt-idx='7' tabIndex='0' className='page-link'>Next</a>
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
              {/* BEGIN primary modal */}
									<div className='modal fade' id='defaultModalPrimary' tabIndex='-1' role='dialog' aria-hidden='true'>
										<div className='modal-dialog' role='document'>
											<div className='modal-content'>
												<div className='modal-header'>
													<h5 className='modal-title'>Default modal</h5>
													<button type='button' className='btn-close' data-bs-dismiss='modal' aria-label='Close'></button>
												</div>
												<div className='modal-body m-3'>
													<p className='mb-0'>Use Bootstrap’s JavaScript modal plugin to add dialogs to your site for lightboxes, user notifications, or completely custom content.</p>
												</div>
												<div className='modal-footer'>
													<button type='button' className='btn btn-secondary' data-bs-dismiss='modal'>Close</button>
													<button type='button' className='btn btn-primary'>Save changes</button>
												</div>
											</div>
										</div>
									</div>
							{/* END primary modal */}


              {/* Off Canvas Start */}
              <Offcanvas show={this.state.show} onHide={this.handleClose} placement={this.state.placement}  className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Offcanvas</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                <Accordion defaultActiveKey='0'>
                  <Accordion.Item eventKey='0'>
                    <Accordion.Header>Accordion Item #1</Accordion.Header>
                    <Accordion.Body>
                    <form id='validation-form'>
                    <div className='row'>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Email</label>
                          <input type='text' className='form-control' name='validation-email' placeholder='Email' />
                          <small className='form-text d-block text-muted'>Example block-level help text here.</small>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Password</label>
                          <input type='password' className='form-control' name='validation-password' placeholder='Password' />
                          <small className='form-text d-block text-muted'>Example block-level help text here.</small>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Confirm password</label>
                          <input type='password' className='form-control' name='validation-password-confirmation' placeholder='Confirm password' />
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Required</label>
                          <input type='text' className='form-control' name='validation-required' placeholder='Required' />
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>URL</label>
                          <input type='text' className='form-control' name='validation-url' placeholder='URL' />
                        </div>
                      </div>
                      <div className='col-4'>
                      <div className='mb-3 error-placeholder'>
											<label className='form-label'>Select</label>
                        <select className='form-control' name='validation-select'>
                          <option value>Select gear...</option>
                            <optgroup label='Climbing'>
                              <option value='pitons'>Pitons</option>
                              <option value='cams'>Cams</option>
                              <option value='nuts'>Nuts</option>
                              <option value='bolts'>Bolts</option>
                              <option value='stoppers'>Stoppers</option>
                              <option value='sling'>Sling</option>
                            </optgroup>
                            <optgroup label='Skiing'>
                              <option value='skis'>Skis</option>
                              <option value='skins'>Skins</option>
                              <option value='poles'>Poles</option>
                            </optgroup>
                          </select>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Multiselect</label>
                          <select className='form-control' name='validation-multiselect' multiple>
                            <optgroup label='Climbing'>
                              <option value='pitons'>Pitons</option>
                              <option value='cams'>Cams</option>
                              <option value='nuts'>Nuts</option>
                              <option value='bolts'>Bolts</option>
                              <option value='stoppers'>Stoppers</option>
                              <option value='sling'>Sling</option>
                            </optgroup>
                            <optgroup label='Skiing'>
                              <option value='skis'>Skis</option>
                              <option value='skins'>Skins</option>
                              <option value='poles'>Poles</option>
                            </optgroup>
                          </select>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Text</label>
                          <textarea className='form-control' name='validation-text'></textarea>
                        </div>
                      </div>
                      <div className='col-4'>
                      <Form.Group controlId='formFile' className='mb-3'>
                        <Form.Label>Default file input example</Form.Label>
                        <Form.Control type='file' />
                      </Form.Group>
                      </div>
                      <div className='col-4'>
                      <div>
                      <label className='form-check'>
                        <input className='form-check-input' type='radio' value='option1' name='radios-example' checked />
                        <span className='form-check-label'>
                          Option one is this and that&mdash;be sure to include why it's great
                        </span>
                      </label>
                        <label className='form-check'>
                        <input className='form-check-input' type='radio' value='option2' name='radios-example' />
                        <span className='form-check-label'>
                          Option two can be something else and selecting it will deselect option one
                        </span>
                      </label>
                        <label className='form-check'>
                        <input className='form-check-input' type='radio' value='option3' name='radios-example' disabled />
                        <span className='form-check-label'>
                          Option three is disabled
                        </span>
                      </label>
                      </div>
                      </div>
                      <div className='col-4'>
                      <div className='mb-3 error-placeholder'>
                        <label className='form-label'>Checkbox</label>
                          <br />
                          <label className='form-check d-block'>
                          <input type='checkbox' className='form-check-input' name='validation-checkbox' />
                          <span className='form-check-label'>Check me</span>
                        </label>
                      </div>
                      <label className='form-check'>
                        <input className='form-check-input' type='checkbox' value='' disabled />
                        <span className='form-check-label'>
                          Can't check this
                        </span>
                      </label>
                      </div>
                      <div className='col-4'>
                      <div className='form-check form-switch'>
                        <input className='form-check-input' type='checkbox' id='flexSwitchCheckDefault' />
                        <label className='form-check-label' for='flexSwitchCheckDefault'>Default switch checkbox input</label>
                      </div>
                      <div className='form-check form-switch'>
                        <input className='form-check-input' type='checkbox' id='flexSwitchCheckChecked' checked />
                        <label className='form-check-label' for='flexSwitchCheckChecked'>Checked switch checkbox input</label>
                      </div>
                      <div className='form-check form-switch'>
                        <input className='form-check-input' type='checkbox' id='flexSwitchCheckDisabled' disabled />
                        <label className='form-check-label' for='flexSwitchCheckDisabled'>Disabled switch checkbox input</label>
                      </div>
                      <div className='form-check form-switch'>
                        <input className='form-check-input' type='checkbox' id='flexSwitchCheckCheckedDisabled' checked disabled />
                        <label className='form-check-label' for='flexSwitchCheckCheckedDisabled'>Disabled checked switch checkbox input</label>
                      </div>
                      </div>
                      <div className='col-4'>
                        <div className='mb-3 error-placeholder'>
                          <label className='form-label'>Checkbox group</label>
                          <label className='form-check'>
                          <input type='checkbox' className='form-check-input' name='validation-checkbox-group-1' />
                          <span className='form-check-label'>One</span>
                        </label>
                        <label className='form-check'>
                          <input type='checkbox' className='form-check-input' name='validation-checkbox-group-2' />
                          <span className='form-check-label'>Two</span>
                        </label>
                        </div>
                      </div>
                      <div className='col-4'>
                      <div className='mb-3 error-placeholder'>
                        <label className='form-label'>Email</label>
                        <input type='text' className='form-control is-invalid' name='validation-email' placeholder='Email' aria-invalid='true' />
                        <label id='validation-email-error' className='error jquery-validation-error small form-text invalid-feedback' for='validation-email'>This field is required.</label></div>
                      </div>
                      <div className='col-4'>
                      <div className='mb-3 success-placeholder'>
                        <label className='form-label'>Email</label>
                        <input type='text' className='form-control is-valid' name='validation-email' placeholder='Email' aria-invalid='true' />
                        <label id='validation-email-success' className='success jquery-validation-success small form-text valid-feedback' for='validation-email'>This field is required.</label></div>
                      </div>
                      <div className='col-4'>
                      <div className='mb-3'>
                        <label className='form-label'>Disabled input</label>
                        <input type='text' className='form-control' placeholder='Disabled input' disabled />
                      </div>
                    </div>
                    <div className='col-4'>
                    <div className='mb-3'>
                        <label className='form-label'>Disabled select menu</label>
                        <select className='form-select' disabled>
                          <option>Disabled select</option>
                        </select>
                      </div>
                    </div>
                      </div>

                      <div className='mb-3'>
										<button className='btn btn-pill btn-primary'>Primary</button>
										<button className='btn btn-pill btn-secondary'>Secondary</button>
										<button className='btn btn-pill btn-success'>Success</button>
										<button className='btn btn-pill btn-danger'>Danger</button>
										<button className='btn btn-pill btn-warning'>Warning</button>
										<button className='btn btn-pill btn-info'>Info</button>
									</div>
									<div>
										<button className='btn btn-pill btn-primary' disabled>Primary</button>
										<button className='btn btn-pill btn-secondary' disabled>Secondary</button>
										<button className='btn btn-pill btn-success' disabled>Success</button>
										<button className='btn btn-pill btn-danger' disabled>Danger</button>
										<button className='btn btn-pill btn-warning' disabled>Warning</button>
										<button className='btn btn-pill btn-info' disabled>Info</button>
									</div>
									</form>
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey='1'>
                    <Accordion.Header>Accordion Item #2</Accordion.Header>
                    <Accordion.Body>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                      eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                      minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                      aliquip ex ea commodo consequat. Duis aute irure dolor in
                      reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                      pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                      culpa qui officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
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

export default ProductsPage;
