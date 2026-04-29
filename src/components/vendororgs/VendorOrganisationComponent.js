/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react';
import { Button, Modal } from 'react-bootstrap';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';
import hashHistory from '../../hashHistory';

import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import localForage from '../../hooks/localForage';

import { PostVendorOrganisationList, PutVendorOrganisationStatusUpdate, PutVendorOrganisationDelete } from '../../actions/vendororgs/VendorOrganisationAction';
import VendorOrganisationCreateComponent from './VendorOrganisationCreateComponent'
import { VendorOrganisationView, VendorOrganisationEdit } from '../../containers/vendororgs';

const VendorOrganisationComponenet = (props) => {
  const placement = 'end';
  const [vnderOrgList, setVnderOrgList] = useState([]);
  const [vnderOrgListCount, setVnderOrgListCount] = useState(0);
  const [show, setShow] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const [pageLimit, setPageLimit] = useState(1);
  const [searchString, setSearchString] = useState('');
  const [isViewShow, setViewShow] = useState(false);
  const [value, setValue] = useState('');
  const [recordId, setRecordId] = useState('');
  const [data, setData] = useState({});
  const [mShow, setMShow] = useState(false);
  const [isTrue, setIsTrue] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    async function fetchData() {
      await localForage.removeItem('vendorOrganation');
      await localForage.removeItem('ContractDetails');
    }
    fetchData();
  }, []);

  useEffect(() => {
    const reqBody = { activePage, pageLimit, searchString }
    vndrOrgList(reqBody);
  }, []);

  const vndrOrgList = (reqBody) => {
    props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        setVnderOrgList(resObj.resData.VndrOrgList);
        setVnderOrgListCount(resObj.resData.VndrOrgListCount)
      } else {
        setVnderOrgList([]);
        setVnderOrgListCount(0)
      }
    });
  }

  const onChangePageLmt = (event) => {
    const pageLimit = parseInt(event.target.value);
    setPageLimit(pageLimit);
    setActivePage(1);
    const reqBody = { activePage: 1, pageLimit, searchString }
    vndrOrgList(reqBody);
  }

  const handleChangeSearch = (e) => {
    const reqBody = { activePage, pageLimit, searchString: e.target.value }
    if (e.target.value) {
      setSearchString(e.target.value);
    } else {
      setSearchString('');
      vndrOrgList(reqBody);
    }
  };

  const handleKeyInput = (e) => {
    const reqBody = { activePage, pageLimit, searchString }
    e.key === 'Enter' && vndrOrgList(reqBody);
  }

  const handlePagination = (activePage) => {
    setActivePage(activePage);
    const reqBody = { activePage, pageLimit, searchString }
    vndrOrgList(reqBody)
  }

  const handleShow = () => {
    setShow(!show);
    setValue('create')
    setViewShow(false);
  }

  const handleClose = async () => {
    await localForage.removeItem('ContractDetails');
    setShow(false);
  }
  const handleViewShow = (item, key) => {
    setViewShow(true);
    setValue(key);
    setShow(!show);
    setData({ _id: item._id, vendorType: item.vType, organisationName: item.voName, vendorOrgNameLw: item.voNameLow, organisationCode: item.voCode, cinNumber: item.voCinNum, gstNumber: item.voGstNum, panNumber: item.voPanNum, contactPerson: item.vocPerson, mobileCountryCode: item.vocMobCc, mobileNumber: item.vocMobNum, altMobileCountryCode: item.vocAltMobCc, alternateMobileNumber: item.vocAltMobNum, emailId: item.vocEmID, alternateEmailId: item.vocAltEmID, status: item.hoda, notes: item.voNotes, houseNo: item.intiNum, address: item.chirunama, landMark: item.lmark, country: item.desam, countryCode: item.desamCode, pincode: item.pincode, state: item.rastr, stateCode: item.rastrCode, district: item.jilla, districtCode: item.jillaCode, mandal: item.mandal, village: item.vuru });
    setRecordId(item._id)
  }

  const onChangeModal = (item) => {
    setMShow(!mShow);
    setData(item);
  }

  const onChangeStsUpdate = (val) => {
    val === 'upd' ? stsUpda() : vndrDel();
  }

  const stsUpda = () => {
    const status = data.hoda == 'Active' ? 'Inactive' : 'Active';
    const recordId = data._id;
    let reqObj = { status, recordId };
    props.PutVendorOrganisationStatusUpdate(reqObj, resObj => {
      if (resObj.status == '200') {
        const reqBody = { activePage, pageLimit, searchString }
        vndrOrgList(reqBody);
        setMShow(false);
      }
    })
  }

  const vndrDel = () => {
    const reqBody = { vendorOrgId: data._id, crntPgNum: 1, pageLimit: 1, searchStr: '' };
    props.PutVendorOrganisationDelete(reqBody, resObj => {
      if (resObj.status == '200') {
        const reqBody = { activePage, pageLimit, searchString }
        vndrOrgList(reqBody);
        setMShow(false);
      } else {
        setErr(resObj.message)
      }
    })
  }

  return (
    <div className='wrapper'>
      <SidebarComponent />
      <div className='main'>
        <HeaderComponent />
        <main className='content'>
          <div className='container-fluid p-0'>
            <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={handleShow}>
              <i className='fas fa-plus'></i> Add Vendor
            </a>
            <h1 className='h3 mb-3'>Vendors Page</h1>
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
                            <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' onChange={(e) => onChangePageLmt(e)}>
                              <option value='1'>1</option>
                              <option value='2'>2</option>
                              <option value='10'>10</option>
                              <option value='25'>25</option>
                              <option value='50'>50</option>
                              <option value='100'>100</option>
                            </select> entries </label>
                          </div>
                        </div>
                        <div className='col-sm-12 col-md-6'>
                          <div id='datatables-reponsive_filter' className='dataTables_filter'>
                            <label>Search: <input type='search' className='form-control form-control-sm' placeholder='' aria-controls='datatables-reponsive' onChange={handleChangeSearch} onKeyPress={handleKeyInput} />
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className='table-rasponsive'>
                        <table className='table'>
                          <thead>
                            <tr>
                              {/* <th scope='col'>#</th> */}
                              <th scope='col'>Vendor Type</th>
                              <th scope='col'>Vendor Name</th>
                              <th scope='col'>Vendor Code</th>
                              <th scope='col'>Contact Person</th>
                              <th scope='col'>Mobile #</th>
                              <th scope='col'>Email ID</th>
                              <th scope='col'>GST #</th>
                              <th scope='col'>PAN #</th>
                              <th scope='col'>Status</th>
                              <th scope='col'>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {vnderOrgList && vnderOrgList.length && vnderOrgList.map((item, i) => {
                              return (
                                <tr key={item._id}>
                                  <td>{item.vType}</td>
                                  <td>{item.voName}</td>
                                  <td>{item.voCode}</td>
                                  <td>{item.vocPerson}</td>
                                  <td>{item.vocMobCcNum}</td>
                                  <td>{item.vocEmID}</td>
                                  <td>{item.voGstNum}</td>
                                  <td>{item.voPanNum}</td>
                                  <td>{item.hoda}</td>
                                  <td className='table-action'>
                                    <button className={item.hoda == 'Active' ? 'btn btn-danger text-center me-2' : 'btn btn-success text-center me-2'} onClick={() => { onChangeModal(item), setIsTrue(true) }}>{item.hoda == 'Active' ? 'Inactivate' : 'Activate'}</button>
                                    <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary' onClick={() => handleViewShow(item, 'view')}><i className='fa fa-eye'></i></a>
                                    <a className='me-2' ><i className='fa fa-trash' onClick={() => { onChangeModal(item), setIsTrue(false) }}></i></a>
                                    <a className='me-2' onClick={() => handleViewShow(item, 'edit')}><i className='fa fa-edit' ></i></a>
                                    <a className='me-2' onClick={() => hashHistory.push(`/vendors/sales-orders/${item._id}/${item.voName}/${item.voCode}`)}><i className="fa fa-bars" aria-hidden="true"></i></a>
                                    <a className='me-2'onClick = {() => hashHistory.push(`/vendors/del-locations/${item._id}/${item.voName}/${item.voCode}`)}><i className='fa fa-location' ></i></a>
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                      {vnderOrgListCount > 0 ?
                        <Pagination
                          className='mt-10'
                          activePage={activePage}
                          itemsCountPerPage={pageLimit}
                          totalItemsCount={vnderOrgListCount}
                          pageRangeDisplayed={5}
                          onChange={handlePagination}
                        />
                        : null}
                    </div>
                    <Modal show={mShow} onHide={() => setMShow(false)}>
                      <Modal.Body>
                        {isTrue ?
                          <Modal.Title id='contained-modal-title-vcenter'><h5>Are You Sure Want to {data.hoda == 'Active' ? 'Inactivate' : 'Activate'} {data.voName} </h5></Modal.Title> :
                          <Modal.Title id='contained-modal-title-vcenter'><h5>Are You Sure Want to Delete {data.voName} </h5></Modal.Title>}
                      </Modal.Body>
                      <p class='text-danger text-center'>{err}</p>
                      <Modal.Footer>
                        <Button variant='primary' onClick={() => onChangeStsUpdate(isTrue ? 'upd' : 'del')}>Yes</Button>
                        <Button variant='danger' onClick={() => { setMShow(false), setErr('') }}>No</Button>
                      </Modal.Footer>
                    </Modal>
                  </div>
                  <Offcanvas show={show} onHide={handleClose} placement={placement} className='me-2'>
                    <Offcanvas.Header closeButton onClick={handleClose}>Vendor Organizations</Offcanvas.Header>
                    <Offcanvas.Body>
                      {isViewShow && value == 'view' && <VendorOrganisationView _id={recordId} isViewShow={(e) => setViewShow(e)} show={(e) => setShow(e)} onValue={(e) => setValue(e)} onChangevndrOrgList={(e) => vndrOrgList(e)} />}
                      {isViewShow && value == 'edit' && <VendorOrganisationEdit isViewShow={(e) => setViewShow(e)} onChangeshow={(e) => setShow(e)} onChangeList={(e) => vndrOrgList(e)} onValue={(e) => setValue(e)} vndrOrgDts={data} />}
                      {value == 'create' && <VendorOrganisationCreateComponent show={(e) => setShow(e)} onChangevndrOrgList={(e) => vndrOrgList(e)} />}
                    </Offcanvas.Body>
                  </Offcanvas>
                </div>
              </div>
            </div>
          </div>
        </main>
        <FooterComponent />
      </div>
    </div>
  );
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  PutVendorOrganisationStatusUpdate: (body, cb) => dispatch(PutVendorOrganisationStatusUpdate(body, cb)),
  PutVendorOrganisationDelete: (body, cb) => dispatch(PutVendorOrganisationDelete(body, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(VendorOrganisationComponenet);
