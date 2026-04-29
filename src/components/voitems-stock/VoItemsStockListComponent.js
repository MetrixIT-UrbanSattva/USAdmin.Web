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
import { SidebarComponent } from '../sidebar';
import VoItemsStockBillAddComponent from './VoItemsStockBillAddComponent';
import VoItemsStockMovesCreate from './VoItemsStockMovesCreate';
import VoItemsStockViewComponent from './VoItemsStockViewComponent';
import { PostVndrItemsStockList } from '../../actions/voitems-stock/VoItemsStockActions';

class VoItemsStockListComponent extends Component {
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
      stockData: {},
      stockList: [],
      stockListCount: 0,
      action: '',
      actions: { stockTitle: 'Bill Create', moveTitle: 'Stock Move', viewTitle: 'Stock View' },
      recordId: ''
    }
  }
  componentDidMount() {
    const { actPgNum, rLmt, searchStr } = this.state;
    this.itemsStockList(actPgNum, rLmt, searchStr);
  }
  itemsStockList = (actPgNum, rLmt, searchStr) => {
    const reqBody = { actPgNum, rLmt, searchStr };
    this.props.PostVndrItemsStockList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ actPgNum, rLmt, searchStr, stockList: resObj.resData.voItemStockList, stockListCount: resObj.resData.voItemStockCount });
      }
    })
  };
  handleShow = () => {
    this.setState({ show: !this.state.show })
  }
  handleBillCreate = () => {
    const { actions } = this.state;
    this.setState({ show: true, action: actions.stockTitle });
  }
  handleRecordsLimit = (event) => {
    const rLmt = event.target.value;
    const { actPgNum, searchStr } = this.state;
    this.itemsStockList(actPgNum, rLmt, searchStr);
  }
  handleSearchChange = (e) => {
    this.setState({ searchStr: e.target.value });
    if (e.target.value === '') {
      this.itemsStockList(this.state.actPgNum, this.state.rLmt, '')
    }
  }
  getStockList = () => this.componentDidMount();

  handleKeyInput = (e) => e.key === 'Enter' && this.componentDidMount();

  handleClose = () => {
    this.setState({ show: false, action: '' });
  }
  handlePageChange = (actPgNum) => {
    const { rLmt, searchStr } = this.state;
    this.itemsStockList(actPgNum, rLmt, searchStr);
  }
  handleOpenDrawer = () => {
    this.setState({
      enableDrawer: !this.state.enableDrawer
    })
  }
  handleStockMove = (stock) => {
    const stockData = stock
    const { actions } = this.state;
    this.setState({ show: true, action: actions.moveTitle, stockData });
  }
  handleViewShow = (stock) => {
    const { actions } = this.state;
    const recordId = stock._id
    this.setState({ show: true, recordId, action: actions.viewTitle });
  }
  render() {
    const { stockList, stockListCount, action, actions, actPgNum, rLmt, searchStr, show, placement } = this.state
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={() => this.handleBillCreate(actions.stockTitle)}>
                <i className='fas fa-plus'></i>Bill Create</a>
              <h1 className='h3 mb-3'>Items Stock List </h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='card-header'>
                      <h5 className='card-title mb-0'>Stock List</h5>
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
                                <th scope='col'>Branch</th>
                                <th scope='col'>Ware House</th>
                                <th scope='col'>Item</th>
                                <th scope='col'>SKU</th>
                                <th scope='col'>Lot Num</th>
                                <th scope='col'>Batch Num</th>
                                <th scope='col'>BarCode</th>
                                <th scope='col'>Physical Qty</th>
                                <th scope='col'>Actual Physical Qty</th>
                                <th scope='col'>Damaged Qty</th>
                                <th scope='col'>Missed Qty</th>
                                <th scope='col'>Actions</th>
                              </tr>
                            </thead>
                            {stockList.length > 0 ? <tbody>
                              {stockList.map((stock, i) => {
                                return (
                                  <tr key={i}>
                                    <td>{stock.voName}</td>
                                    <td>{stock.sName}</td>
                                    <td>{stock.gName}</td>
                                    <td>{stock.itemPeru}</td>
                                    <td>{stock.iSkuNum}</td>
                                    <td>{stock.iLotNum}</td>
                                    <td>{stock.iBatchNum}</td>
                                    <td>{stock.iBarcode}</td>
                                    <td>{stock.ippQty}</td>
                                    <td>{stock.iappQty}</td>
                                    <td>{stock.idQty}</td>
                                    <td>{stock.imQty}</td>
                                    <td className='table-action'>
                                      <a className='me-2' onClick={() => this.handleViewShow(stock)}><i className='fa fa-eye'></i></a>
                                      <a onClick={() => this.handleStockMove(stock)}><button className='btn btn-primary'>Move</button></a>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody> : <div className='text-center'>No Data</div>}
                          </table>
                          {this.state.stockListCount &&
                            <div>
                              <Pagination
                                activePage={actPgNum}
                                itemsCountPerPage={rLmt}
                                totalItemsCount={stockListCount}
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
                            {action === actions.stockTitle && < VoItemsStockBillAddComponent itemsStockList={this.itemsStockList} handleClose={this.handleClose} rLmt={this.state.rLmt} />}
                            {action === actions.moveTitle && < VoItemsStockMovesCreate itemsStockList={this.itemsStockList} handleClose={this.handleClose} rLmt={this.state.rLmt} stockData={this.state.stockData} />}
                            {action === actions.viewTitle && < VoItemsStockViewComponent recordId={this.state.recordId} />}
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
    PostVndrItemsStockList: (body, cb) => dispatch(PostVndrItemsStockList(body, cb))
  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoItemsStockListComponent);
