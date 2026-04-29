/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import { connect } from 'react-redux';

import HeaderComponent from '../header/HeaderComponent';
import { SidebarComponent } from '../sidebar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import FooterComponent from '../footer/FooterComponent';
import CustsSuprtTicketListComponent from './CustsSuprtTicketListComponent';
import { getVocSupportList } from '../../actions/custsticket/CustsSupportTicketAction';
import CustsSprtTicketCreateComponent from './CustsSprtTicketCreateComponent';
class CustsSupportTicketTabComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      enableDrawer: false,
      supportList: [],
      supportListCount: 0,
      searchStr: '',
      actPgNum: 1,
      rLmt: 10,
      action: '',
      status: 'Open'
    }
  }

  componentDidMount = () => {
    const { actPgNum, rLmt, searchStr, status } = this.state;
    this.getSupportListData(actPgNum, rLmt, searchStr, status);
  }
  
  getSupportListData = (actPgNum, rLmt, searchStr, status) => {
    const reqBody = { actPgNum, rLmt, searchStr, status };
    this.props.getVocSupportList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        var supportList = resObj.resData.resArr.supportList;
        var supportListCount = resObj.resData.resArr.supportListCount;
        this.setState({ actPgNum, rLmt, searchStr, status, supportList, supportListCount });
      } else {
        this.setState({ actPgNum, rLmt, searchStr, status, supportList: [], supportListCount: 0 })
      }
    })
  }

  handleSelectTab = (key) => {
    this.setState({ status: key });
    this.getSupportListData(this.state.actPgNum, this.state.rLmt, this.state.searchStr, key);
  }

  handleShow = () => this.setState({ show: !this.state.show })
  handleClose = () => this.setState({ show: false });
  handleOpenDrawer = () => this.setState({ enableDrawer: !this.state.enableDrawer })

  render() {
    const totalData = this.props.CustsSupportReducer;
    const statusCount = totalData.supportListCount;
    const OpenCount = statusCount && statusCount.filter(list => list._id == "Open" && list.count);
    const InReviewCount = statusCount && statusCount.filter(list => list._id == "InReview" && list.count);
    const InprocessCount = statusCount && statusCount.filter(list => list._id == "Inprocess" && list.count);
    const EsculatedCount = statusCount && statusCount.filter(list => list._id == "Esculated" && list.count);
    const CloseCount = statusCount && statusCount.filter(list => list._id == "Close" && list.count);
    return (
      <div className='wrapper'>
        {this.state.enableDrawer && <SidebarComponent />}
        <div className='main'>
          <HeaderComponent handleOpenDrawer={this.handleOpenDrawer} />
          <main className='content'>
            <div className='container-fluid p-0'>
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={this.handleShow}>
                <i className='fas fa-plus'>Customer Tickets Create</i>
              </a>
              <h1 className='h3 mb-3'>Customer Tickets / Support</h1>
              <div className='row'>
                <div className='col-12'>
                  <div className='card'>
                    <div className='row'>
                      <div className='col-12 col-lg-12'>
                        <div className='card-header'>
                          <h5 className='card-title mb-0'>Customer Tickets</h5>
                        </div>
                        <div className="row">
                          <div className="col-sm-1">
                            <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Open" ? '#9BC7EB' : '' }} >
                              <div className="card-body p-2 rounded">
                                <h6 className="mb-2 text-violet" >Open</h6>
                                <h5 className="mb-0" >{OpenCount.length ? OpenCount[0].count : 0}</h5>
                              </div>
                            </div>
                          </div>
                          <div className="col-sm-1">
                            <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "InReview" ? '#9BC7EB' : '' }} >
                              <div className="card-body p-2 rounded">
                                <h6 className="mb-2 text-violet">InReview</h6>
                                <h5 className="mb-0" >{InReviewCount.length ? InReviewCount[0].count : 0}</h5>
                              </div>
                            </div>
                          </div>
                          <div className="col-sm-1">
                            <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Inprocess" ? '#9BC7EB' : '' }} >
                              <div className="card-body p-2 rounded">
                                <h6 className="mb-2 text-violet">Inprocess</h6>
                                <h5 className="mb-0" >{InprocessCount.length ? InprocessCount[0].count : 0}</h5>
                              </div>
                            </div>
                          </div>
                          <div className="col-sm-1">
                            <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Esculated" ? '#9BC7EB' : '' }} >
                              <div className="card-body p-2 rounded">
                                <h6 className="mb-2 text-violet">Esculated</h6>
                                <h5 className="mb-0" >{EsculatedCount.length ? EsculatedCount[0].count : 0}</h5>
                              </div>
                            </div>
                          </div>
                          <div className="col-sm-1">
                            <div className="card rounded border-violet" style={{ backgroundColor: this.state.status == "Close" ? '#9BC7EB' : '' }} >
                              <div className="card-body p-2 rounded">
                                <h6 className="mb-2 text-violet">Close</h6>
                                <h5 className="mb-0" >{CloseCount.length ? CloseCount[0].count : 0}</h5>
                              </div>
                            </div>
                          </div>
                        </div>
                        <Tab.Container id='left-tabs-example' defaultActiveKey='Open' value={this.state.status} onSelect={(key) => this.handleSelectTab(key)}>
                          <div className='tab'>
                            <ul className='nav nav-tabs' role='tablist'>
                              <Nav variant='pills'>
                                <Nav.Item>
                                  <Nav.Link eventKey='Open'>Open</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                  <Nav.Link eventKey='InReview'>InReview</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                  <Nav.Link eventKey='Inprocess'>Inprocess</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                  <Nav.Link eventKey='Esculated'>Esculated</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                  <Nav.Link eventKey='Close'>Close</Nav.Link>
                                </Nav.Item>
                              </Nav>
                            </ul>
                            <div>
                              <Tab.Content>
                                <Tab.Pane eventKey='Open'>
                                  <CustsSuprtTicketListComponent state={this.state} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                    searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                                </Tab.Pane>
                                <Tab.Pane eventKey='InReview'>
                                  <CustsSuprtTicketListComponent state={this.state} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                    searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                                </Tab.Pane>
                                <Tab.Pane eventKey='Inprocess'>
                                  <CustsSuprtTicketListComponent state={this.state} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                    searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                                </Tab.Pane>
                                <Tab.Pane eventKey='Esculated'>
                                  <CustsSuprtTicketListComponent state={this.state} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                    searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                                </Tab.Pane>
                                <Tab.Pane eventKey='Close'>
                                  <CustsSuprtTicketListComponent state={this.state} getSupportListData={this.getSupportListData} actPgNum={this.state.actPgNum} rLmt={this.state.rLmt}
                                    searchStr={this.state.searchStr} status={this.state.status} setState={this.setState} />
                                </Tab.Pane>
                              </Tab.Content>
                            </div>
                          </div>
                        </Tab.Container>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Offcanvas show={this.state.show} onHide={this.handleClose} placement={this.state.placement} className='me-2'>
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                  <Offcanvas.Title>Customer Create Support</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  <CustsSprtTicketCreateComponent getSupportListData={this.getSupportListData} handleClose={this.handleClose} rLmt={this.state.rLmt} status={this.state.status} />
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
const mapStateToProps = (state) => ({
  CustsSupportReducer: state.CustsSupportReducer
});
const mapDistachToProps = (dispatch) => ({
  getVocSupportList: (body, cb) => dispatch(getVocSupportList(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(CustsSupportTicketTabComponent);