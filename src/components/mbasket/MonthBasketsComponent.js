/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Pagination from 'react-js-pagination';
import { connect } from 'react-redux';

import HeaderComponent from '../header/HeaderComponent';
import FooterComponent from '../footer/FooterComponent';
import { MonthBasketCreate } from '../../containers/mbasket';
import { GetVoMonthBasketsList, GetVoMonthBasketDelete, GetVoMonthBasketDefault } from '../../actions/mbaskets/MonthBasketsActions';
import { SidebarComponent } from '../sidebar';
// import hashHistory from '../../hashHistory';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import MonthBaskEditComponent from './MonthBaskEditComponent';
import MonthBaskViewComponent from './MonthBaskViewComponent';
import '../../styles/MonthBasketStyles.css';
import hashHistory from '../../hashHistory';
import { faL } from '@fortawesome/free-solid-svg-icons';

class MonthBasketsComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      delete: false,
      isDefault: false,
      basketList: [],
      activePage: 1,
      searchStr: '',
      pageLimit: 10,
      bsktListCount: 0,
      enableDrawer: false,
      placement: 'end',
      recordId: '',
      action: '',
      actions: { MBasCreate: 'MBask Create', MBasEdit: 'MBask Edit', MBasView: 'MBask View' },
    };
  }

  componentDidMount = () => {
    const { activePage, searchStr, pageLimit } = this.state;
    this.handleBasketList(activePage, searchStr, pageLimit);
  }
  handleBasketList = (activePage, searchStr, pageLimit) => {
    const reqBody = { activePage, searchStr, pageLimit };
    this.props.GetVoMonthBasketsList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ basketList: resObj.resData.result.monthBasketsList, bsktListCount: resObj.resData.result.monthBasketsListCount, activePage, searchStr, pageLimit });
      }
    });
  }

  handleClose = () => this.setState({ show: false });
  handleShow = (action) => this.setState({ show: true, action });
  handleOpenDrawer = () => this.setState({ enableDrawer: !this.state.enableDrawer });

  handleBasketLimit = (event) => {
    const pageLimit = event.target.value;
    this.handleBasketList(1, this.state.searchStr, pageLimit);
  }

  handleView = (recordId) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.MBasView, recordId });
  }
  handleEdit = (recordId) => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.MBasEdit, recordId });

  }
  handleDelete = (recordId) => {
    this.setState({ delete: true, recordId })
  }
  handleBasDelete = (recordId) => {
    const id = { recordId }
    this.props.GetVoMonthBasketDelete(id, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.handleBasketList(this.state.activePage, this.state.searchStr, this.state.pageLimit)
        this.setState({ delete: false, recordId: '' })
      }
    })
  }

  setDefaultChange = (id, e) => {
    const reqBody = {
      recordId: id
    }
    let isDefault = { ...this.state.isDefault };
    isDefault[id] = e.target.checked
    this.setState({ isDefault: e.target.checked });
    this.props.GetVoMonthBasketDefault(reqBody, (resObj) => {
      if (resObj.status == '200') {
        setTimeout(() => {
          this.handleBasketList(this.state.activePage, this.state.searchStr, this.state.pageLimit)
        }, 100)
      }
    })
  }

  handleKeyInput = (e) => e.key === 'Enter' && this.handleSearch();
  handleChangeSearch = (e) => {
    const searchStr = e.target.value;
    this.setState({ searchStr });
    searchStr == '' && this.handleBasketList(this.state.activePage, '', this.state.pageLimit);
  }
  handleSearch = () => this.handleBasketList(1, this.state.searchStr, this.state.pageLimit);
  handlePagination = (pageNum) => this.handleBasketList(pageNum, this.state.searchStr, this.state.pageLimit);

  render() {
    const { action, actions, recordId, isDefault } = this.state;
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' onClick={() => this.handleShow(actions.MBasCreate)}>
                <i className='fas fa-plus'></i> Basket Create
              </a>
              <h1 className='h3 mb-3'>Basket List</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Basket List Page</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' onChange={(event) => this.handleBasketLimit(event)} value={this.state.pageLimit} >
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                              </select> entries </label>
                            </div>
                          </div>
                          <div className='col-sm-6'>
                            <div className='input-group'>
                              <input type='search' className='form-control' placeholder='search here..' aria-label='Sizing example input' aria-describedby='inputGroup-sizing-default' onKeyPress={this.handleKeyInput} value={this.state.searchStr} onChange={this.handleChangeSearch} />
                              <span className=' bg-violet' id='inputGroup-sizing-default'> <button className='btn btn-default btn-md bg-violet' onClick={this.handleSearch}> Search</button></span>
                            </div>
                          </div>
                        </div>
                        <div className='table-responsive'>
                          <table className='table border-secondary table-hover table-sm'>
                            <thead>
                              <tr>
                                <th scope='col'>Name</th>
                                <th scope='col'>Basket Type</th>
                                <th scope='col'>VendOName</th>
                                <th scope='col'>btSeq</th>
                                <th scope='col'>status </th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {this.state.basketList.length ? this.state.basketList.map((list, index) => {
                                return (
                                  <tr key={list._id}>
                                    <td><div>
                                      <a><input type="checkbox" className="form-check-input"
                                        value={isDefault}
                                        checked={list.isDefault == true ? list.isDefault : isDefault[list._id]}
                                        // checked={list.isDefault ? true : this.state.isDefault[list._id] == true ? true : false}
                                        onChange={(e) => this.setDefaultChange(list._id, e)} />Set as default</a>
                                    </div></td>
                                    <td>{list.bName}</td>
                                    <td>{list.bType}</td>
                                    <td>{list.voName}</td>
                                    <td>{list.btSeq}</td>
                                    <td>{list.hoda}</td>
                                    <td className='actions'>
                                      <div className='d-flex mr-2'>
                                        <div onClick={() => this.handleView(list._id)} className='me-2'><span><i className='fa fa-eye text-primary' /></span></div>
                                        <div onClick={() => this.handleEdit(list._id)} className='me-2'><span><i className='fa fa-edit text-warning' /></span></div>
                                        <div onClick={() => this.handleDelete(list._id)} ><span><i className='fa fa-trash' /></span></div>
                                      </div>
                                    </td>
                                  </tr>
                                )
                              }) : <tr>
                                <td></td><td></td><td></td><td></td><td></td><td></td>
                              </tr>}
                            </tbody>
                          </table>
                          {this.state.bsktListCount > 0 ?
                            <div>
                              <Pagination
                                className='mt-0'
                                activePage={this.state.activePage}
                                itemsCountPerPage={this.state.pageLimit}
                                totalItemsCount={this.state.bsktListCount}
                                pageRangeDisplayed={5}
                                onChange={this.handlePagination}
                              />
                            </div>
                            : null
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Off Canvas Start */}
              <Offcanvas show={this.state.show} onHide={this.handleClose} placement={this.state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Month Basket - {action ? ' - ' + action : ''}</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  {action === actions.MBasCreate && <MonthBasketCreate handleClose={this.handleClose} handleBasketList={this.handleBasketList} />}
                  {action === actions.MBasEdit && <MonthBaskEditComponent handleClose={this.handleClose} recordId={recordId} handleBasketList={this.handleBasketList} />}
                  {action === actions.MBasView && <MonthBaskViewComponent handleClose={this.handleClose} recordId={recordId} handleBasketList={this.handleBasketList} />}
                </Offcanvas.Body>
              </Offcanvas>
            </div>
            <div>
              <Modal show={this.state.delete} onHide={() => this.setState({ edit: false })} className='modal-s'>
                <Modal.Header closeButton>
                  <Modal.Title>Delete Month Basket</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <Modal.Dialog><h1 className='text-primary'>Do you want to delete ?</h1></Modal.Dialog>
                </Modal.Body>
                <Modal.Footer>
                  <Button variant="warning" onClick={() => this.handleBasDelete(this.state.recordId)}>Yes</Button>
                  <Button variant="primary" onClick={() => this.setState({ edit: false })}>
                    Close
                  </Button>
                </Modal.Footer>
              </Modal>
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    )
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  GetVoMonthBasketsList: (body, cb) => dispatch(GetVoMonthBasketsList(body, cb)),
  GetVoMonthBasketDelete: (body, cb) => dispatch(GetVoMonthBasketDelete(body, cb)),
  GetVoMonthBasketDefault: (body, cb) => dispatch(GetVoMonthBasketDefault(body, cb))

});

export default connect(mapStateToProps, mapDistachToProps)(MonthBasketsComponent);