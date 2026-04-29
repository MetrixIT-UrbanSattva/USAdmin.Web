/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { getVocSupportList, putVocSupportStatusUpdate } from '../../actions/custsticket/CustsSupportTicketAction';

class CustsSuprtTicketListComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      statusModal: false,
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      key: '',
      status: '',
      cHoda: '',
      stNotes: '',
      srNotes: '',
      list: {},
      errorMsg: '',
    }
  }

  handleChangeStatus = (list, key) => {
    this.setState({ status: key })
    this.setState({ statusModal: true, key, list, status: list.hoda, errorMsg: '' })
  }

  handleUpdateStatus = (list, status) => {
    const reqBody = {
      recordId: list._id,
      status, stNotes: this.state.stNotes, srNotes: this.state.srNotes,
      cHoda: status == 'Close' ? 'Close' : 'Active',
    }
    this.props.putVocSupportStatusUpdate(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ statusModal: false , stNotes:'', srNotes:''});
        this.props.getSupportListData(1, 10, this.props.searchStr, this.props.status);
      } else {
        this.setState({ statusModal: true, list, stNotes:'', srNotes:'', errorMsg: "Status Update Is Failed" })
      }
    });
  }

  handleRecordsLimit = (event) => {
    const rLmt = event.target.value;
    this.setState({ rLmt })
    const { actPgNum, searchStr, status } = this.props.state;
    this.props.getSupportListData(actPgNum, rLmt, searchStr, status);
  }

  handlePageChange = (actPgNum) => {
    const { rLmt, searchStr, status } = this.props.state;
    this.props.getSupportListData(actPgNum, rLmt, searchStr, status);
  }

  handleSearchChange = (e) => {
    const searchStr = e.target.value
    this.setState({ searchStr });
    if (searchStr === '') {
      const { actPgNum, rLmt, searchStr, status } = this.props.state;
      this.props.getSupportListData(actPgNum, rLmt, '', status);
    }
    else {
      const { actPgNum, rLmt, searchStr, status } = this.props.state;
      this.props.getSupportListData(actPgNum, rLmt, searchStr, status);
    }
  }
  handleKeyInput = (e) => e.key === 'Enter' && this.listApi()
;''
  listApi = () => {
    const { actPgNum, rLmt, status } = this.props.state;
    this.props.getSupportListData(actPgNum, rLmt, this.state.searchStr, status);
  }

  render() {
    const totalData = this.props.CustsSupportReducer;
    const data = totalData.supportList;
    const dataCount = data.supportListCount;
    const { statusModal, list, key, stNotes, srNotes, errorMsg } = this.state;
    const { actPgNum, rLmt } = this.props.state;
    return (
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
                  value={this.state.searchStr} onChange={this.handleSearchChange} onKeyPress={this.handleKeyInput} />
                  <span className=' bg-violet' id='inputGroup-sizing-default'> <button className='btn btn-default btn-md bg-violet' onClick={this.listApi}> Search</button></span>
                </label>
              </div>
            </div>
          </div>
          <div className='table-rasponsive'>
            <table className='table'>
              <thead>
                <tr>
                  <th scope='col'>Vendor Name</th>
                  <th scope='col'>support Type</th>
                  <th scope='col'>Ticket</th>
                  <th scope='col'>Created By</th>
                  <th scope='col'>Contact Number #</th>
                  <th scope='col'>Contact Email</th>
                  <th scope='col'>Created Date</th>
                  <th scope='col'>Status</th>
                  <th scope='col'>Actions</th>
                </tr>
              </thead>
              {data.supportList && data.supportList.length > 0 ? <tbody>
                {data.supportList && data.supportList.map((list, i) => {
                  return (
                    <tr key={i}>
                      <td>{list.voName}</td>
                      <td>{list.sType}</td>
                      <td>{list.sTicket}</td>
                      <td>{list.scName}</td>
                      <td>{list.scMobCcNum}</td>
                      <td>{list.scEmID}</td>
                      <td>{list.cDtStr}</td>
                      <td>{list.hoda}</td>
                      <td className="table-action">
                        {list.hoda == "Open" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'InReview') }}>InReview</button> : ''}
                        {list.hoda == "Open" || list.hoda == "InReview" ? <button className="btn btn-sm success m-2  btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Inprocess') }}>Inprocess</button> : ''}
                        {list.hoda == "Open" || list.hoda == "InReview" || list.hoda == "Inprocess" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Esculated') }}>Esculated</button> : ''}
                        {list.hoda == "Open" || list.hoda == "InReview" || list.hoda == "Inprocess" || list.hoda == "Esculated" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Close') }}>Close</button> : ''}
                        {list.hoda == "Close" ? <button className="btn btn-sm success m-2 btn-outline-primary" onClick={() => { this.handleChangeStatus(list, 'Open') }}>ReOpen</button> : ''}
                      </td>
                    </tr>
                  );
                })}
              </tbody> : <div className='text-center'> No Data</div>}
            </table>

            {dataCount > 0 ?
              <div>
                <Pagination
                  activePage={actPgNum}
                  itemsCountPerPage={Number(rLmt)}
                  totalItemsCount={dataCount}
                  pageRangeDisplayed={5}
                  onChange={this.handlePageChange}
                />
              </div> : null}
            <div>
            </div>
            <Modal show={statusModal} onHide={() => this.setState({ statusModal: false })} className='modal-s'>
              <Modal.Header closeButton>
                <Modal.Title>Customer Support/Ticket Status Update</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <h1> Are you sure you want to <b>{key}</b> ?</h1>
                <div className='row'>
                  <div className='col-12 mb-3'>
                    <label>Ticket</label> : {list.sTicket}<br />
                    <label>CreatedBy</label> : {list.scName}<br />
                    <label>ContactNumber#</label> : {list.scMobCcNum}<br />
                    <label>ContactEmail</label> : {list.scEmID}<br />
                    <div className='col-12 mb-3'>
                      <h6 className='heading'>Internal Notes :</h6>
                      <textarea className='form-control' name='validation-text' value={stNotes} onChange={(e) => this.setState({ stNotes: e.target.value })}></textarea>
                    </div>
                    <div className='col-12 mb-3'>
                      <h6 className='heading'>Customer Notes :</h6>
                      <textarea className='form-control' name='validation-text' value={srNotes} onChange={(e) => this.setState({ srNotes: e.target.value })}></textarea>
                    </div>
                  </div>
                </div>
              </Modal.Body>
              <Modal.Footer>
                <p className='text-danger'>{errorMsg}</p>
                <Button variant="primary" onClick={() => this.handleUpdateStatus(list, key)}>
                  Yes
                </Button>
                <Button variant="secondary" onClick={() => this.setState({ statusModal: false, stNotes:'', srNotes:'' })}>
                  No
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  CustsSupportReducer: state.CustsSupportReducer
});

const mapDistachToProps = (dispatch) => ({
  getVocSupportList: (body, cb) => dispatch(getVocSupportList(body, cb)),
  putVocSupportStatusUpdate: (body, cb) => dispatch(putVocSupportStatusUpdate(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(CustsSuprtTicketListComponent);
