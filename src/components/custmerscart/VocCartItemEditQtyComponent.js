/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';

import FooterComponent from '../footer/FooterComponent';
import { PostCustomerCartItemView, PostCustomerCartItemUpdateQty } from '../../actions/customerscart/VocCartActions';

class VocCartItemEditQtyComponent extends React.Component {
  constructor(props) {
    super(props);
    const itemData = props.updateData
    const cartData = props.cartData
    this.state = {
      show: false,
      placement: 'end',
      itemId: itemData.itemId,
      vendorOrgId: itemData.vendorOrgId,
      userId: itemData.userId,
      resData: {},
      cartData: cartData,
      qty: itemData.qty,
      edit: false
    }

  }
  componentDidMount() {
    this.custEditView();
  }

  custEditView = () => {
    const itemId = this.state.itemId;
    const vendorOrgId = this.state.vendorOrgId;
    const userId = this.state.userId;

    const reqBody = { itemId, vendorOrgId, userId }
    this.props.PostCustomerCartItemView(reqBody, resObj => {
      if (resObj.status == '200') {
        this.setState({ resData: resObj.resData.result })
      } else {
        this.setState({ resData: {} })
      }
    });
  }
  handleShow = () => {
    this.setState({ show: !this.state.show })
  }
  handleClose = () => {
    this.setState({ show: false });
  }
  editPopUp = (e) => {
    this.setState({ edit: true, e })
  }
  handleEditQty = () => {
    const cartData = this.state.cartData
    const vocCartItems = cartData.vocCartItems
    vocCartItems.forEach(data => {
      if (this.state.itemId == data.voItem) {
        const reqBody = {
          recordId: cartData._id,
          cartItemId: data._id,
          qty: this.state.qty,
        }
        this.props.PostCustomerCartItemUpdateQty(reqBody, resObj => {
          if (resObj.status == "200") {
            this.setState({ edit: false })
            this.props.cartItemList()
          }
        });
      }
    })
  }
  handleEditClose = () => {
    this.setState({ edit: false, qty: this.props.updateData.qty })
    this.custEditView();
  }

  render() {
    return (
      <div className='wrapper'>
        {/* <SidebarComponent /> */}
        <div className='main'>
          {/* <HeaderComponent /> */}
          <main className="content">
            <div className="container-fluid p-0">
              <h1 className="h3 mb-3">Quantity Update</h1>
              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-body">
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className="row mb-3">
                          <div className="col-sm-12 col-md-6">

                          </div>
                          <div className="col-sm-12 col-md-6">
                          </div>
                        </div>
                        <div className='table-rasponsive' >
                          <table className="table">
                            <thead>
                              <tr>
                                <th scope="col">Item</th>
                                <th scope="col">Mrp</th>
                                <th scope="col">Selling Price</th>
                                <th scope="col">Units</th>
                                <th scope="col">Status</th>
                                <th scope="col">Total Price</th>
                                <th scope="col">Update Quantity</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>{this.state.resData.itemPeru}<br />{this.state.resData.vibagam}<br />{this.state.resData.samuham}</td>
                                <td>{this.state.resData.iMrp}</td>
                                <td>{this.state.resData.isPrice}</td>
                                <td>{this.state.resData.units}</td>  
                                <td>{this.state.resData.voHoda}</td>
                                <td>{this.state.qty * this.state.resData.isPrice}</td>
                                <td className="table-action">
                                  <a className='me-2' ><input className="w-25" type="text" aria-controls="datatables-reponsive" onChange={(e) => this.setState({ qty: e.target.value })} value={this.state.qty} />
                                    <span><button onClick={this.editPopUp}>Update</button></span> </a>
                                </td>
                              </tr>

                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          <FooterComponent />
          <div>
            <Modal show={this.state.edit} onHide={() => this.setState({ edit: false })} className='modal-s'>
              <Modal.Header closeButton>
                <Modal.Title>Edit Quantity</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Modal.Dialog><h1 className='text-primary'>Do you want to change the quantity of {this.state.resData.itemPeru}?</h1></Modal.Dialog>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="warning" onClick={() => this.handleEditQty()}>Yes</Button>
                <Button variant="primary" onClick={() => this.handleEditClose() }>
                  Close
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
      </div>
    );
  }

}
const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostCustomerCartItemView: (body, cb) => dispatch(PostCustomerCartItemView(body, cb)),
  PostCustomerCartItemUpdateQty: (body, cb) => dispatch(PostCustomerCartItemUpdateQty(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VocCartItemEditQtyComponent);


