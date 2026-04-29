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
import FooterComponent from '../footer/FooterComponent';
import MyAccountComponent from './MyAccountComponent';
import { MyAddressessComponent, MyNotificationsComponent, MyOrdersComponent, MyViewedProductsComponent, MyWishlistComponent } from './index';
import MyBasketComponent from './MyBasketComponent';
import { postVocUserView, postCustWishlist, getVocAddressList } from '../../actions/customers/CustomersActions';

class VocUserProfileComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      recordId: props.id,
      key: 'first',
      userData: {},
      wishlistData: [],
      userAddress: [],
      wishlistCount: 0,
      activePg: 1,
      pglmt: 10,
      searchString: '',
    }
  }
  
  componentDidMount(){
    const reqBody = {recordId: this.props.id};
    this.props.postVocUserView(reqBody, (resObj) => {
      if(resObj.status == '200') {
        this.setState({userData: resObj.resData});
      } else {
        this.setState({userData: {}});
      }
    });
  } 
  changeSetState = (data) => {
    this.setState({...data})
  }
  onChangeKey = (key) => {
    if (key == 'fourth') {
      const { activePg, pglmt, searchString } = this.state;
      const reqBody = { uid: this.state.recordId, activePg, pglmt, searchString };
       this.custWishList(reqBody);
       } else if (key == 'second') {
        this.vocAddressList();
    } else {
      this.setState({ key });

    }
  }

  custWishList = (reqBody) => {
    this.props.postCustWishlist(reqBody, resObj => {
      if (resObj.status == '200') {
        const result = resObj?.resData.result;
        this.setState({ wishlistData: result.wishlist, wishlistCount: result.wishlistCount, key:  'fourth', activePg: reqBody.activePg, pglmt: reqBody.pglmt, searchString: reqBody.searchString });
      } else {
        this.setState({ wishlistData: [], wishlistCount: 0, key:  'fourth', activePg: reqBody.activePg, pglmt: reqBody.pglmt, searchString: reqBody.searchString });
      }
    });
  }

  vocAddressList = () => {
    const usrId = this.state.recordId;
    this.props.getVocAddressList(usrId, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ userAddress: resObj.resData.result, key:  'second' });
      } else {
        this.setState({ userAddress: [], key:  'second' });
      }
    });
  }

  render() {
    const { recordId, userData, userAddress } = this.state;
    return (
      <div className='wrapper'>
        <SidebarComponent />
        <div className='main'>
          <HeaderComponent />
          <main className='content'>
            <div className='container-fluid p-0'>
              <h1 className='h3 mb-3'>User Profile</h1>
              <div className='row'>
                <div className='col-12 col-lg-12'>
                  <Tab.Container id='left-tabs-example' defaultActiveKey= {this.state.key} onSelect={(k) => this.onChangeKey(k)}>
                    <div className='tab'>
                      <ul className='nav nav-tabs' role='tablist'>
                        <Nav variant='pills'>
                          <Nav.Item>
                            <Nav.Link eventKey='first'>My Account</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey='second'>My Addresses</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey='third'>My Orders</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey='fourth'>My Wishlist</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey='fifth'>My Baskets</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey='sixth'>My Viewed Products</Nav.Link>
                          </Nav.Item>
                          <Nav.Item>
                            <Nav.Link eventKey='seventh'>Notifications</Nav.Link>
                          </Nav.Item>
                        </Nav>
                      </ul>
                      <div>
                        <Tab.Content>
                          <Tab.Pane eventKey='first'>
                            <MyAccountComponent userData={userData} recordId={recordId} />
                          </Tab.Pane>

                          <Tab.Pane eventKey='second'>
                            <MyAddressessComponent usrId={recordId} userData={userData} userAddress={userAddress}/>
                          </Tab.Pane>

                          <Tab.Pane eventKey='third'>
                            <MyOrdersComponent />
                          </Tab.Pane>

                          <Tab.Pane eventKey='fourth'>
                            <MyWishlistComponent uid={recordId} state={this.state} custWishList={this.custWishList} />
                          </Tab.Pane>

                          <Tab.Pane eventKey='fifth'>
                            <MyBasketComponent />
                          </Tab.Pane>

                          <Tab.Pane eventKey='sixth'>
                            <MyViewedProductsComponent />
                          </Tab.Pane>

                          <Tab.Pane eventKey='seventh'>
                            <MyNotificationsComponent />
                          </Tab.Pane>
                        </Tab.Content>
                      </div>
                    </div>
                  </Tab.Container>
                </div>
              </div>
            </div>
          </main>
          <FooterComponent />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  postVocUserView: (body, cb) => dispatch(postVocUserView(body, cb)),
  postCustWishlist: (body, cb) => dispatch(postCustWishlist(body, cb)),
  getVocAddressList: (usrId, cb) => dispatch(getVocAddressList(usrId, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(VocUserProfileComponent);