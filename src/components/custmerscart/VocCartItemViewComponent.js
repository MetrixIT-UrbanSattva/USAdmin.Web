/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';

import FooterComponent from '../footer/FooterComponent';
import { PostCustomerCartItemView } from '../../actions/customerscart/VocCartActions';

class VocCartItemViewComponent extends React.Component {
  constructor(props) {
    super(props);
    const itemData = props.viewData
    this.state = {
      show: false,
      placement: 'end',
      itemId: itemData.itemId,
      vendorOrgId: itemData.vendorOrgId,
      userId: itemData.userId,
      resData: {},
      qty: itemData.qty,
      edit: false
    }

  }
  componentDidMount() {
    this.custCartView();
  }

  custCartView = () => {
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

  render() {
    return (
      <div className='wrapper'>
        {/* <SidebarComponent /> */}
        <div className='main'>
          {/* <HeaderComponent /> */}
          <main className="content">
            <div className="container-fluid p-0">
              <div>
                <div className='row'>
                  <div className='col'>
                    <div className='card mb-2'>
                      <div className='card-header bg-soft-violet'>
                        <h1 className="mx-5">Cart Item View</h1>
                      </div>
                      <div className='card-body pb-0'>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item</h6>
                          </div>
                          <div className='col-4 mb-3'>
                            <img src={this.state.resData.filePath} alt="no-image" title="product-img" className="rounded m-2" height={90} />
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Vendor Organisation</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.voName}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Vendor Organisation Code</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.voCode}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item Name</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.itemPeru}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item Code</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.itemCode}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item Section</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.vibagam}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item Group</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.samuham}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item Category</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.vargam}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Item Sub Category</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.upaVargam}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Status</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.custHoda}</label>
                          </div>
                        </div>
                        <div className='row each-row my-3'>
                          <div className='col-2'>
                            <h6 className='heading'>Units</h6>
                          </div>
                          <div className='col-2'>
                            <label>{this.state.resData.units}</label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              <div>
              </div>
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    );
  }

}
const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostCustomerCartItemView: (body, cb) => dispatch(PostCustomerCartItemView(body, cb))
});
export default connect(mapStateToProps, mapDistachToProps)(VocCartItemViewComponent);


