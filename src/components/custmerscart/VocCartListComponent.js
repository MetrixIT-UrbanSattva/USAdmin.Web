/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { connect } from 'react-redux';

import FooterComponent from '../../components/footer/FooterComponent';
import VocCartItemViewComponent from './VocCartItemViewComponent';
import VocCartItemEditQtyComponent from './VocCartItemEditQtyComponent';
import { PostCustomerCartList, PostCustomerCartItemDelete } from '../../actions/customerscart/VocCartActions';

class VocCartListComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    const userData = props.userData;
    this.state = {
      show: false,
      placement: 'end',
      userId: userData._id,
      vendorOrgId: userData.vndrOrg,
      searchStr: '',
      cartItems: [],
      cartShow: false,
      viewShow: false,
      viewData: {},
      cartData: {},
      updateData: {},
      item: {},
      del: false,
      totalPrice: []
    };
  }
  componentDidMount() {
    this.custCartList();

  }

  custCartList = () => {
    const { userId, vendorOrgId } = this.state;
    const reqBody = { userId, vendorOrgId };
    this.props.PostCustomerCartList(reqBody, resObj => {
      if (resObj.status == '200') {
        this.setState({ cartItems: resObj.resData.cartItems.result, totalPrice: [], cartData: resObj.resData.cartData, cartShow: false });
      } else {
        this.setState({ cartItems: [], totalPrice: [] });
      }
    });
  }

  handleSearch = (e) => {
    const value = e.target.value
    if (value && value.length > 0) {
      const { cartItems } = this.state;
      const results = cartItems.filter((user) => {
        return user.itemPeru.toLowerCase().includes(value.toLowerCase()) ||
          user.vargam.toLowerCase().includes(value.toLowerCase()) ||
          user.voiCode.toLowerCase().includes(value.toLowerCase()) ||
          user.maker.toLowerCase().includes(value.toLowerCase()) ||
          user.voName.toLowerCase().includes(value.toLowerCase())
      });
      this.setState({ cartItems: results })
    } else {
      this.custCartList()
    }
  }

  handleShow = () => {
    this.setState({ show: !this.state.show, cartShow: false });
  }
  handleClose = () => {
    this.setState({ show: false, viewShow: false });
  }
  handleViewShow = (item) => {
    let viewData = {};
    viewData.itemId = item._id,
      viewData.vendorOrgId = item.vndrOrg,
      viewData.userId = this.state.userId,
      this.setState({ viewShow: true, viewData });
  }
  handleUpdateShow = (item) => {
    let updateData = {};
    const cartdata = this.state.cartData
    const voCartItems = cartdata.vocCartItems
    updateData.itemId = item._id,
      updateData.vendorOrgId = item.vndrOrg,
      updateData.userId = this.state.userId,
      voCartItems.forEach(data => {
        if (item._id == data.voItem) {
          updateData.qty = data.qty
        }
      })
    this.setState({ cartShow: true, updateData });
  }
  deletePopUp = (item) => {
    this.setState({ del: true, item })
  }
  handleDelete = (item) => {
    const cartdata = this.state.cartData
    const voCartItems = cartdata.vocCartItems
    voCartItems.forEach(data => {
      if (item._id == data.voItem) {
        const reqBody = {
          cartId: cartdata._id,
          cartItemId: data._id,
          cartVocItemId: data.voItem,
          cartVocItemCode: data.voiCode
        }
        this.props.PostCustomerCartItemDelete(reqBody, resObj => {
          if (resObj.status == "200") {
            this.setState({ del: false });
            this.custCartList();
          }
        })
      }
    });
  }

  render() {
    const { userData } = this.props;
    return (
      <div className='wrapper'>
        {/* <SidebarComponent /> */}
        <div className='main'>
          {/* <HeaderComponent /> */}
          <main className="content">
            <div className="container-fluid p-0">
              <h1 className="h3 mb-3">Customer Cart Items</h1>
              <div className="row" >
                <div className="col-12">
                  <div className="card">
                    <div className="card-body">
                      <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                        <div className="row mb-3">
                          <div className="col-sm-12 col-md-6">
                            <label>User Name: {userData.pName}</label>
                            <br /><label>Mobile #: {userData.mobCcNum}</label>
                          </div>
                          <div className="col-sm-12 col-md-6">
                            <div id="datatables-reponsive_filter" className="dataTables_filter">
                              <label>Search:<input type="search" className="form-control form-control-sm" placeholder="" aria-controls="datatables-reponsive" onChange={this.handleSearch} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className='table-rasponsive'>
                          <table className="table">
                            <thead>
                              <tr>
                                <th scope="col">Vendor</th>
                                <th scope="col">Vendor Code</th>
                                <th scope="col">Item</th>
                                <th scope="col">Type</th>
                                <th scope="col">Manufacturer</th>
                                <th scope="col">Qty</th>
                                <th scope="col">Units</th>
                                <th scope="col">Mrp</th>
                                <th scope="col">Selling Price</th>
                                <th scope="col">Total Price</th>
                                {/* Qty, Units, MRP, Selling Price */}
                                <th scope="col">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {this.state.cartItems.map((item, i) => {
                                const data = this.state.cartData && this.state.cartData.vocCartItems.find(data => data.voItem === item._id);
                                const total = data.qty * item.isPrice
                                this.state.totalPrice.push(total)
                                return <tr>
                                  <td>{item.voName}</td>
                                  <td>{item.voiCode}</td>
                                  <td>{item.itemPeru}</td>
                                  <td>{item.vargam}</td>
                                  <td>{item.maker}</td>
                                  <td>{data.qty}</td>
                                  <td>{data.units}</td>
                                  <td>{item.iMrp}</td>
                                  <td>{item.isPrice}</td>
                                  <td>{total}</td>

                                  <td className="table-action">
                                    <a className='me-2'  ><i className="fa fa-eye" title='Cart Item View' onClick={() => this.handleViewShow(item)}></i></a>
                                    <a className='me-2'  ><i className="fa fa-edit" title='Update Quantity' onClick={() => this.handleUpdateShow(item)}></i></a>
                                    <a onClick={() => this.deletePopUp(item)}><i className="fa fa-trash" title='Delete'></i></a>
                                  </td>
                                </tr>
                              }
                              )}


                            </tbody>
                          </table>
                        </div>
                        <div class="row">
                          <div class="col-sm-12 col-md-7">
                            <div >Cart Total Value: <label>{this.state.totalPrice.reduce((a, v) => a = a + v, 0)}</label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Off Canvas Start */}
              <Offcanvas show={this.state.viewShow} onHide={this.handleClose} placement={this.state.placement} className="me-2">
                <Offcanvas.Header closeButton onClick={this.handleClose}>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  < VocCartItemViewComponent viewData={this.state.viewData} />
                </Offcanvas.Body>
              </Offcanvas>
              {/* Off Canvas End */}
            </div>
          </main>

          <FooterComponent />
          <div>
            <Modal show={this.state.cartShow} onHide={() => this.setState({ cartShow: false })} className='modal-xl'>
              <Modal.Header closeButton>
              </Modal.Header>
              <Modal.Body closeButton>
                <VocCartItemEditQtyComponent updateData={this.state.updateData} cartItemList={this.custCartList} cartData={this.state.cartData} />
              </Modal.Body>
              <Modal.Footer>
              </Modal.Footer>
            </Modal>
          </div>
          <div>
            <Modal show={this.state.del} onHide={() => this.setState({ del: false })} className='modal-s'>
              <Modal.Header closeButton>
                <Modal.Title><h2>Delete</h2></Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Modal.Dialog><h1 className='text-primary'>Are you want sure to delete  {this.state.item.itemPeru}?</h1></Modal.Dialog>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="danger" onClick={() => this.handleDelete(this.state.item)}>
                  Yes
                </Button>
                <Button variant="primary" onClick={() => this.setState({ del: false })}>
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
const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostCustomerCartList: (body, cb) => dispatch(PostCustomerCartList(body, cb)),
  PostCustomerCartItemDelete: (body, cb) => dispatch(PostCustomerCartItemDelete(body, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(VocCartListComponent);


