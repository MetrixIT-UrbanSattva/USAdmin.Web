
/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";

import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';

import Table from 'react-bootstrap/Table';


import { data } from '../../assets/data/data'
import { PostCustOrdersList } from '../../actions/custOrders/CustOrderActions'
import Modal from 'react-bootstrap/Modal';

class MyOrdersComponent extends React.Component {

  constructor() {
    super();
    this.state = {
      expandedRows: [],
      expandState: [],
      show: false,
      placement: 'end',
      ordersList: [],
      data: [],
      itemList: data,
      items: [],
      orderId: ''
    }
  }

  componentDidMount = () => {
    const reqBody = {
      recordId: this.props.id
    }
    this.props.PostCustOrdersList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ ordersList: resObj.resData })
      } else {
        this.setState({ ordersList: [] })
      }
    })
  }

  handleOpenNotificationdropdown = () => {
    this.setState({
      isOpenNotifyDropdown: !this.state.isOpenNotifyDropdown
    })
  }

  ordered_items = () => {
    this.setState({ ordered_itemsModal: true })
  }
  handleClose = () => {
    this.setState({ show: false })
  }
  handleModal = (e, id) => {
    this.setState({ show: true, orderId: id })
  }

  handleEpandRow = (event, userId) => {
    const items = data.filter(each => each.id == userId)
    this.setState({ items })
    const currentExpandedRows = this.state.expandedRows;
    const isRowExpanded = currentExpandedRows.includes(userId);
    let obj = [];
    isRowExpanded ? (obj[userId] = false) : (obj[userId] = true);
    this.setState({ expandState: obj });

    const newExpandedRows = isRowExpanded ?
      currentExpandedRows.filter(id => id !== userId) :
      currentExpandedRows.concat(userId);

    this.setState({ expandedRows: newExpandedRows })
  }

  render() {
    const { items } = this.state;
    return (
      <div>
        <div>
          <div className="card-header">
            <div className="card-actions float-end">
              <div className="dropdown position-relative">
                <a href="#" data-bs-toggle="dropdown" data-bs-display="static">
                  <a onClick={this.handleOpenNotificationdropdown} data-bs-toggle="dropdown" data-bs-display="static">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-more-horizontal align-middle"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
                  </a>
                </a>
                <div className={('dropdown-menu dropdown-menu-end', { 'show': this.state.isOpenNotifyDropdown })} aria-labelledby='messagesDropdown'>
                  <a className="dropdown-item" onClick={this.ordered_items}></a>

                </div>

                <div className="dropdown-menu dropdown-menu-end">
                  <a className="dropdown-item" href="#">Action</a>
                  <a className="dropdown-item" href="#">Another action</a>
                  <a className="dropdown-item" href="#">Something else here</a>
                </div>
              </div>
            </div>
            <h5 className="card-title mb-0">My Orders</h5>
          </div>
          <div className="card-body py-4">

            <Table responsive>
              <thead>
                <tr>
                  <th></th>
                  <th>Order ID</th>
                  <th>Ordered Date</th>
                  <th>Completed Date</th>
                  <th>Order Amount</th>
                  <th>Items Count</th>
                  <th>Delivery Item</th>
                  <th>Rejected Item</th>
                  <th>Cancelled Item</th>
                  <th>Status</th>
                  <th>Actions</th>

                </tr>
              </thead>
              <tbody>
                {
                  data.map((user) =>
                    <>
                      <tr key={user.id} className='odd'>
                        <td> </td>
                        <td>
                          {user['order_id']}
                        </td>
                        <td>
                          {user['ordered_date']}
                        </td>

                        <td>
                          {user['completed_date']}
                        </td>
                        <td>
                          {user['order_amount']}
                        </td>
                        <td>
                          {user['items_count']}
                        </td>
                        <td>
                          {user['delivery_item']}
                        </td>
                        <td>
                          {user['rejected_item']}
                        </td>
                        <td>
                          {user['cancelled_item']}
                        </td>
                        <td>
                          <span className="badge bg-success">{user['status']}</span>
                        </td>

                        <td>
                          <Button

                            variant="link"
                            onClick={event => this.handleEpandRow(event, user.id)}>
                            {
                              this.state.expandState[user.id] ?
                                <i className="fa fa-fw fa-minus" /> : <i className="fa fa-fw fa-plus" />
                            }
                          </Button>
                        </td>
                      </tr>
                      {
                        this.state.expandedRows.includes(user.id) ?
                          <tr>
                            {items && items.map((list, i) => {
                              return (
                                <div >
                                  <td>
                                    {list && list.items.map((items, index) => {
                                      return (
                                        <div key={index}>
                                          <td onClick={(e) => this.handleModal(e, items.order_id)}>{items.order_id}</td>
                                          <td>{items.ordered_date}</td>
                                          <td>{items.completed_date}</td>
                                          <td>{items.order_amount}</td>
                                          <td>{items.items_count}</td>
                                          <td>{items.delivery_item}</td>
                                          <td>{items.rejected_item}</td>
                                          <td>{items.cancelled_items}</td>
                                          <td>{items.status}</td>

                                        </div>
                                      )
                                    })}
                                  </td>

                                </div>
                              )
                            })}
                          </tr> : null
                      }
                    </>
                  )}
              </tbody>
            </Table>
          </div>
        </div>
        <Modal show={this.state.show} onHide={this.handleClose} className='modal-lg'>
          <Modal.Header closeButton>
            <Modal.Title> <h5> ordered items </h5></Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div>
              {data.map((list, i) => {
                const orderItems = list.items.filter(each => each.order_id == this.state.orderId)
                return (
                  <div key={i}>
                    {orderItems.map((items, i) => {
                      return (
                        <div>
                          {items.ordered_items}


                        </div>
                      )
                    })}

                  </div>
                )
              })}
            </div>

          </Modal.Body>


        </Modal>



      </div>
    );
  }

}

const mapStateToProps = () => ({});

const mapDistachToProps = (dispatch) => ({
  PostCustOrdersList: (body, cb) => dispatch(PostCustOrdersList(body, cb)),
  PostCustOrdersListActions: (body, cb) => dispatch(PostCustOrdersListActions(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(MyOrdersComponent);
