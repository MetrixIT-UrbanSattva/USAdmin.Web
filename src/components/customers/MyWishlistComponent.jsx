/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import Table from 'react-bootstrap/Table';
import { connect } from 'react-redux';
import Pagination from 'react-js-pagination';

import { Button, Modal } from 'react-bootstrap';

import { postCustWishlist, postCustWishlistRemove } from '../../actions/customers/CustomersActions';

class MyWishlistComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    super(props);
    this.state = {
      wishlistData: [],
      wishlistCount: 0,
      activePg: 1,
      pglmt: 10,
      searchString: '',
      itemData: {},
      show: false
    }
  }

  handleRemove = () => {
    const {itemData} = this.state;
    const reqBody = { recordId: itemData._id, uId:itemData.uId,  voItem: itemData.voItem, voiCode: itemData.voiCode };
    this.props.postCustWishlistRemove(reqBody, (resObj) => {
      this.props.custWishList({uid: this.props.uid, activePg: 1, pglmt: 10, searchString: ''});
      this.setState({show: false})
    });
  }

  handlePagination = (activePg) => {
    this.props.custWishList({uid: this.props.uid, activePg, pglmt: this.state.pglmt, searchString: ''});
    this.setState({ activePg });

  }

  handleChangeSearch = (e) => {
    if (e.target.value) {
      this.setState({searchString: e.target.value});
    } else {
      this.setState({searchString: ''});
      this.props.custWishList({uid: this.props.uid, activePg: 1, pglmt: 10, searchString: ''})
    }    
  };

   handleKeyInput = (e) => {
    e.key === 'Enter' && this.props.custWishList({uid: this.props.uid, activePg: 1, pglmt: 10, searchString: this.state.searchString});
  }
  onChangePageLmt = (event) => {
    const pglmt = parseInt(event.target.value);
    this.setState({pglmt})
    this.props.custWishList({uid: this.props.uid, activePg: 1, pglmt, searchString: ''});
  }

  render() {
    const {wishlistData, wishlistCount, activePg, pglmt} =  this.props.state;
    const {show, itemData } = this.state;
    return (
      <div>
        <div className="card-header">
          {/* <div className="card-actions float-end">
            <div className="dropdown position-relative">
              <a href="#" data-bs-toggle="dropdown" data-bs-display="static">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="feather feather-more-horizontal align-middle"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
              </a>
              <div className="dropdown-menu dropdown-menu-end">
                <a className="dropdown-item" href="#">Action</a>
                <a className="dropdown-item" href="#">Another action</a>
                <a className="dropdown-item" href="#">Something else here</a>
              </div>
            </div>
          </div> */}
           
          <div className='row mb-1'>
            <div className='col-sm-8 col-md-8'>
            <h5 className="card-title mb-0">My Wishlist</h5>
            </div>
            <div className='col-sm-4 col-md-4 d-flex-between'>
              <div className='dataTables_length float-end ms-4' id='datatables-reponsive_length'>
                <label>Show <select name='datatables-reponsive_length' aria-controls='datatables-reponsive' className='form-select form-select-sm' value={pglmt} onChange={(e) => this.onChangePageLmt(e)}>
                  <option value='1'>1</option>
                  <option value='2'>2</option>
                  <option value='10'>10</option>
                  <option value='25'>25</option>
                  <option value='50'>50</option>
                  <option value='100'>100</option>
                </select> entries </label>
              </div>
              <div id='datatables-reponsive_filter' className='dataTables_filter float-end'>
                <label>Search: <input type='search' className='form-control form-control-sm' placeholder='' aria-controls='datatables-reponsive' onChange={this.handleChangeSearch} onKeyPress={this.handleKeyInput} />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="card-body py-4">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Product</th>
                <th>Mrp</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {wishlistData && wishlistData.map((item, i) => {
                return (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td><img src={item.filePath} alt="Stacie Hall" className="img-fluid rounded-circle mb-2" width="50" height="50" /></td>
                    <td>{item.itemPeru}</td>
                    <td>{item.iMrp}</td>
                    <td>{item.isPrice}</td>
                    <td>{item.iTotalRatings}</td>
                    <td>
                      <div className='d-flex'>
                        {/* <a className="me-2"><i className='me-2 fa fa-fw fa-shopping-cart'></i>Move To Cart</a> */}
                        <a className="me-2" onClick={() => this.setState({show: true, itemData: item})}><i className='me-2 fa fa-fw fa-shopping-cart'></i>Remove</a>
                      </div>
                    </td>
                    <Modal show={show} onHide={() => this.setState({show: false})}>
                      <Modal.Body>
                          <Modal.Title id='contained-modal-title-vcenter'><h5>Are You Sure Want to Delete {itemData.itemPeru} </h5></Modal.Title>
                      </Modal.Body>
                      <Modal.Footer>
                        <Button variant='primary' onClick={this.handleRemove}>Yes</Button>
                        <Button variant='danger' onClick={() => this.setState({show: false})}>No</Button>
                      </Modal.Footer>
                    </Modal>
                  </tr>
                )
              })}
            </tbody>
          </Table>
          {wishlistCount > 0 ?
            <Pagination
              className='mt-10'
              activePage={activePg}
              itemsCountPerPage={pglmt}
              totalItemsCount={wishlistCount}
              pageRangeDisplayed={5}
              onChange={this.handlePagination}
            />
            : null}
        </div>
      </div>
    );
  }

}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  postCustWishlist: (body, cb) => dispatch(postCustWishlist(body, cb)),
  postCustWishlistRemove: (body, cb) => dispatch(postCustWishlistRemove(body, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(MyWishlistComponent);
