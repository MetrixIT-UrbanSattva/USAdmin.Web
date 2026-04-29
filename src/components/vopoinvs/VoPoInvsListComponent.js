/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Offcanvas } from 'react-bootstrap';
import FooterComponent from '../footer/FooterComponent';
import HeaderComponent from '../header/HeaderComponent';
import Pagination from 'react-js-pagination';
import { PostVndrPoInvoiceList } from '../../actions/vopoinvs/VoPoInvsActions';
import { SidebarComponent } from '../sidebar';
import VoPoInvsAddComponent from './VoPoInvsAddComponent';
import VoPoInvsLinesListComponent from './VoPoInvsLinesListComponent';
import VoPoInvsViewComponent from './VoPoInvsViewComponent'

class VoPoInvsListComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      placement: 'end',
      errorMsg: '',
      show: false,
      enableDrawer: false,
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      poInv: '',
      invocieList: [],
      invocieListCount: 0,
      action: '',
      actions: { purchaseTitle: 'Purchase Order Create', LinesTitle: 'Purchase Order Lines', invoiceView: 'Invoice View' },
    }
  }
  componentDidMount() {
    const { actPgNum, rLmt, searchStr } = this.state;
    this.poInvList(actPgNum, rLmt, searchStr);
  }
  poInvList = (actPgNum, rLmt, searchStr) => {
    const reqBody = { actPgNum, rLmt, searchStr };
    this.props.PostVndrPoInvoiceList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ actPgNum, rLmt, searchStr, invocieList: resObj.resData.invocieList, invocieListCount: resObj.resData.invocieListCount });
      }
    })
  };
  handleShow = () => {
    this.setState({ show: !this.state.show })
  }
  handlePOCreate = () => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.purchaseTitle });
  }
  handleRecordsLimit = (event) => {
    const rLmt = event.target.value;
    const { actPgNum, searchStr } = this.state;
    this.poInvList(actPgNum, rLmt, searchStr);
  }
  handleSearchChange = (e) => {
    this.setState({ searchStr: e.target.value });
    if (e.target.value === '') {
      this.poInvList(this.state.actPgNum, this.state.rLmt, '')
    }
  }
  getStockList = () => this.componentDidMount();

  handleKeyInput = (e) => e.key === 'Enter' && this.componentDidMount();

  handleClose = () => {
    this.setState({ show: false, action: '' });
  }
  handlePageChange = (actPgNum) => {
    const { rLmt, searchStr } = this.state;
    this.poInvList(actPgNum, rLmt, searchStr);
  }
  handleOpenDrawer = () => {
    this.setState({
      enableDrawer: !this.state.enableDrawer
    })
  }
  handleLinesList = (data) => {
    const poInv = data._id
    const { actions } = this.state;
    this.setState({ show: true, action: actions.LinesTitle, poInv });
  }
  handleInvoiceView = (data) => {
    const poInv = data._id
    const { actions } = this.state;
    this.setState({ show: true, action: actions.invoiceView, poInv });
  }
  render() {
    const { invocieList, invocieListCount, action, actions, actPgNum, rLmt, searchStr, show, placement } = this.state
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={() => this.handlePOCreate(actions.purchaseTitle)}>
                <i className='fas fa-plus'></i>Purchase Order Create</a>
              <h1 className='h3 mb-3'>Purchase Order Invoices </h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Invoice List</h5>
                    </div>
                    <div className='card-body'>
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className='row mb-3'>
                          <div className='col-sm-12 col-md-6'>
                            <div className='dataTables_length' id='datatables-reponsive_length'>
                              <label>Show <select value={rLmt} onChange={this.handleRecordsLimit} name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm'>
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
                              <label> <input type='search' className='form-control form-control-sm' placeholder='Search Here' aria-controls='datatables-reponsive'
                                value={searchStr} onChange={this.handleSearchChange} onKeyPress={this.handleKeyInput} />
                                <span className=' bg-violet' id='inputGroup-sizing-default'> <button className='btn btn-default btn-md bg-violet' onClick={this.getStockList}> Search</button></span>
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className='table'>
                            <thead>
                              <tr>
                                <th scope='col'>Vendor</th>
                                <th scope='col'>Invoice #</th>
                                <th scope='col'>Invoice Date</th>
                                <th scope='col'>Po #</th>
                                <th scope='col'>PO Date</th>
                                <th scope='col'>PO Vendor</th>
                                <th scope='col'>PoVndr Gst</th>
                                <th scope='col'>PoVndr CIN</th>
                                <th scope='col'>Items Count</th>
                                <th scope='col'>Items Qty</th>
                                <th scope='col'>Inv Amount</th>
                                <th scope='col'>Inv Gst Amount</th>
                                <th scope='col'>Net Amount</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            {invocieList.length > 0 ? <tbody>
                              {invocieList.map((data, i) => {
                                return (
                                  <tr key={i}>
                                    <td>{data.voName}</td>
                                    <td>{data.poInvNum}</td>
                                    <td>{data.poInvDtStr}</td>
                                    <td>{data.poNum}</td>
                                    <td>{data.poDtStr}</td>
                                    <td>{data.poVoName}</td>
                                    <td>{data.poVoGst}</td>
                                    <td>{data.poVoCin}</td>
                                    <td>{data.iiCount}</td>
                                    <td>{data.iitQty}</td>
                                    <td>{data.itAmt}</td>
                                    <td>{data.itiGstAmt}</td>
                                    <td>{data.iNetAmt}</td>
                                    <td className='table-action'>
                                      <a onClick={() => this.handleLinesList(data)}><button className='btn btn-primary'>Inv Lines</button></a>
                                      <a onClick={() => this.handleInvoiceView(data)}><i className='fa fa-eye' ></i></a>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody> : <div className='text-center'>No Data</div>}
                          </table>
                          {this.state.invocieListCount &&
                            <div>
                              <Pagination
                                activePage={actPgNum}
                                itemsCountPerPage={rLmt}
                                totalItemsCount={invocieListCount}
                                pageRangeDisplayed={5}
                                onChange={this.handlePageChange}
                              />
                            </div>}
                        </div>
                        <Offcanvas show={show} onHide={this.handleClose} placement={placement} className="me-2">
                          <Offcanvas.Header closeButton onClick={this.handleClose}>
                            <Offcanvas.Title>{action ? ' - ' + action : ''}</Offcanvas.Title>
                          </Offcanvas.Header>
                          <Offcanvas.Body>
                            {action === actions.purchaseTitle && < VoPoInvsAddComponent poInvList={this.poInvList} handleClose={this.handleClose} rLmt={this.state.rLmt} />}
                            {action === actions.LinesTitle && < VoPoInvsLinesListComponent poInv={this.state.poInv} handleClose={this.handleClose} />}
                            {action === actions.invoiceView && < VoPoInvsViewComponent poInv={this.state.poInv} handleClose={this.handleClose} />}
                          </Offcanvas.Body>
                        </Offcanvas>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => {
  return {
    PostVndrPoInvoiceList: (body, cb) => dispatch(PostVndrPoInvoiceList(body, cb))
  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoPoInvsListComponent);
