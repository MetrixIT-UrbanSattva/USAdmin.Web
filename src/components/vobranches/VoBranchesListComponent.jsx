/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';

import { SidebarComponent } from '../sidebar';
import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';

import '../../styles/MonthBasketStyles.css';
import VoBranchCreateComponent from './VoBranchCreateComponent';
import VoBranchesViewComponent from './VoBranchesViewComponent';
import VoBranchEditComponent from './VoBranchEditComponent';
import {GetVoBranchesList} from '../../actions/vendors/VoBranchesActions';

class VoBranchesListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      curntPgNum: 1,
      placement: 'end',
      searchStr: '',
      rLmt: 10,
      recordId: '',
      action: '',
      actions: {crtTitle: 'Branch Create', viewTitle: 'Branch View', editTitle: 'Branch Edit'}
    };
  }

  handleShow = (action) => this.setState({ show: true, action });
  handleClose = () => this.setState({ show: false, action: '' });

  componentDidMount() {
    const { curntPgNum, rLmt, searchStr } = this.state;
    this.getVndrBraList(curntPgNum, rLmt, searchStr);
  }
  getVndrBraList = (curntPgNum, rLmt, searchStr) => {
    const reqBody = {curntPgNum, rLmt, searchStr};
    this.props.GetVoBranchesList(reqBody, (resObj) => {
      if (resObj.status === '200') {
        this.setState({ curntPgNum, rLmt, searchStr });
      }
    });
  }

  inputValueChange = (event) => {
    const searchStr = event.target.value;
    if (!searchStr) {
      this.getVndrBraList(1, this.state.rLmt, searchStr);
    } else {
      this.setState({ searchStr });
    }
  }
  handleSearchKeyPress = (event) => event.key === 'Enter' && this.getVndrBraList(1, this.state.rLmt, this.state.searchStr);

  pageChange = (event) => {
    const rLmt = event.target.value;
    this.getVndrBraList(1, rLmt, this.state.searchStr);
  }
  handleChangePage = (pageNum) => this.getVndrBraList(pageNum, this.state.rLmt, this.state.searchStr);
  handleView = (recordId) => {
    const {actions} = this.state;
    this.setState({ show: true, action: actions.viewTitle, recordId });
  }

  hadleEdit = (recordId) => {
    const {actions} = this.state;
    this.setState({show: true, action: actions.editTitle, recordId});
  }

  render() {
    const {voBranchesList, voBranchesListCount} = this.props.VoBranchesReducer;
    const {recordId, action, actions} = this.state;
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={() => this.handleShow(actions.crtTitle)}>
                <i className='fas fa-plus'>Create Branch</i>
              </a>
              <h1 className='h3 mb-3'>Vendor Branches</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Vendor Branches - List</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select onChange={this.pageChange} value={this.state.rLmt} name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm'>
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
                              <label>Search: <input type='search' onChange={this.inputValueChange} onKeyPress={this.handleSearchKeyPress} className='form-control form-control-sm' placeholder='' aria-controls='datatables-reponsive' /></label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col'>Vendor Name</th>
                                <th scope='col'>Branch</th>
                                <th scope='col'>Code</th>
                                <th scope='col'>Contact</th>
                                <th scope='col'>Mobile #</th>
                                <th scope='col'>Email</th>
                                <th scope='col'>Status</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {voBranchesList.map((vobObj, i) => (
                                <tr key={vobObj._id}>
                                  <td>{vobObj.voName}</td>
                                  <td>{vobObj.saka}</td>
                                  <td>{vobObj.sCode}</td>
                                  <td>{vobObj.cp}</td>
                                  <td>{vobObj.mobCcNum}</td>
                                  <td>{vobObj.emID}</td>
                                  <td>{vobObj.sHoda}</td>
                                  <td className='table-action'>
                                    <a className='me-2' data-bs-toggle='modal' onClick={() => this.hadleEdit(vobObj._id)} ><i className='fa fa-edit'></i></a>
                                    <a className='me-2' ><i className='fa fa-trash'></i></a>
                                    <a ><i className='fa fa-eye' onClick={() => this.handleView(vobObj._id)}></i></a>
                                  </td>
                                </tr>
                              )
                              )}
                            </tbody>
                          </table>
                          {voBranchesListCount ?
                            <Pagination
                              className='mt-0'
                              activePage={this.state.curntPgNum}
                              itemsCountPerPage={this.state.rLmt}
                              totalItemsCount={voBranchesListCount}
                              pageRangeDisplayed={5}
                              onChange={this.handleChangePage}
                            />
                            : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Off Canvas Start */}
              <Offcanvas show={this.state.show} onHide={this.handleClose} placement={this.state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Vendor Branches {action ? ' - ' + action : ''}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.crtTitle && <VoBranchCreateComponent handleClose={this.handleClose} getVndrBraList={this.getVndrBraList} rLmt={this.state.rLmt} />}
                  {action === actions.viewTitle && <VoBranchesViewComponent recordId={recordId} />}
                  {action === actions.editTitle && <VoBranchEditComponent recordId={recordId} handleClose={this.handleClose} getVndrBraList={this.getVndrBraList} rLmt={this.state.rLmt} />}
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

const mapStateToProps = (state) => ({
  VoBranchesReducer: state.VoBranchesReducer
});
const mapDistachToProps = (dispatch) => ({
  GetVoBranchesList: (body, cb) => dispatch(GetVoBranchesList(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VoBranchesListComponent);
