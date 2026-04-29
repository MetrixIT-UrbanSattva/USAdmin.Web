/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import hashHistory from '../../hashHistory';
import classnames from 'classnames';

class SidebarComponent extends React.Component {
  constructor(props) {
    super();
    this.state = {
      isOpenAdManagement: false,
      isOpenVendorManagement: false,
      isOpenCustomerOrdersManagement: false,
      isOpenCustomerManagement: false,
      isOpenItemsManagement: false,
      isOpenDashboard: false
    }
  }
  handleOpenAdminManagement = () => {
    this.setState({
      isOpenAdManagement: !this.state.isOpenAdManagement,
      isOpenVendorManagement: false,
      isOpenCustomerOrdersManagement: false,
      isOpenCustomerManagement: false,
      isOpenItemsManagement: false,
      isOpenDashboard: false
    })
  }
  handleVendorManagement = () => {
    this.setState({
      isOpenVendorManagement: !this.state.isOpenVendorManagement,
      isOpenAdManagement: false,
      isOpenCustomerOrdersManagement: false,
      isOpenCustomerManagement: false,
      isOpenItemsManagement: false,
      isOpenDashboard: false
    })
  }
  handleCustomerOrdersManagement = () => {
    this.setState({
      isOpenCustomerOrdersManagement: !this.state.isOpenCustomerOrdersManagement,
      isOpenAdManagement: false,
      isOpenVendorManagement: false,
      isOpenCustomerManagement: false,
      isOpenItemsManagement: false,
      isOpenDashboard: false
    })
  }
  handleCustomerManagement = () => {
    this.setState({
      isOpenCustomerManagement: !this.state.isOpenCustomerManagement,
      isOpenAdManagement: false,
      isOpenVendorManagement: false,
      isOpenCustomerOrdersManagement: false,
      isOpenItemsManagement: false,
      isOpenDashboard: false
    })
  }
  handleItemsManagement = () => {
    this.setState({
      isOpenItemsManagement: !this.state.isOpenItemsManagement,
      isOpenAdManagement: false,
      isOpenVendorManagement: false,
      isOpenCustomerOrdersManagement: false,
      isOpenCustomerManagement: false,
      isOpenDashboard: false
    })
  }
  handleOpenDashboard = () => {
    this.setState({
      isOpenDashboard: !this.state.isOpenDashboard,
      isOpenAdManagement: false,
      isOpenVendorManagement: false,
      isOpenCustomerOrdersManagement: false,
      isOpenCustomerManagement: false,
      isOpenItemsManagement: false
    })
  }
  render() {
    return (
      <nav id='sidebar' className='sidebar'>
        <div className='sidebar-content js-simplebar'>
          <a className='sidebar-brand' >
            <span className='align-middle me-3'>Admin </span>
          </a>

          <ul className='sidebar-nav'>
            <li className='sidebar-item active dropdown'>
              <a onClick={this.handleOpenDashboard} className={classnames('sidebar-link ', { 'collapsed ': this.state.isOpenDashboard })}>
                {/* <i className='align-middle' data-feather='sliders'></i>  */}
                <i className='fa fa-tachometer-alt'></i>
                <span className='align-middle'>Dashboard</span>
              </a>
              {this.state.isOpenDashboard && 
              <ul  className='sidebar-dropdown list-unstyled '>
                <li className='sidebar-item active'><a className='sidebar-link'>Total Counts</a></li>
                <li className='sidebar-item' onClick={() => hashHistory.push('/products')}><a className='sidebar-link'>Amounts By Group</a></li>
                <li className='sidebar-item'><a className='sidebar-link'>Sales Orders</a></li>
                <li className='sidebar-item'><a className='sidebar-link'>Sales Order Items</a></li>
                <li className='sidebar-item'><a className='sidebar-link'>Vendors</a></li>
                <li className='sidebar-item'><a className='sidebar-link'>Items</a></li>
                <li className='sidebar-item'><a className='sidebar-link'>Support Tickets</a></li>
              </ul>
              }
            </li>
            <li className='sidebar-item dropdown'>
              <a onClick={this.handleOpenAdminManagement} className={classnames('sidebar-link ', { 'collapsed ': this.state.isOpenAdManagement })}>
                {/* <i className='align-middle' data-feather='layout'></i>  */}
                <i className='fa fa-users-cog'></i>
                <span className='align-middle'>Admin Management</span>
              </a>
              {this.state.isOpenAdManagement &&
                <ul className='sidebar-dropdown list-unstyled  ' >
                  <li className={classnames('sidebar-item ', { 'active ': this.state.isOpenAdManagement })}><a className='sidebar-link' onClick={() => hashHistory.push('/adminusers')}>Admin Users</a></li>
                  <li onClick={() => hashHistory.push('/delivery-partners')} className="sidebar-item"><a className="sidebar-link">Delivery Partners</a></li>                  <li className='sidebar-item'><a className='sidebar-link'>Admin Users Access Controls</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Admin Users Access Controls</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Delivery Partners Access Controls</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Lookups</a></li>
                </ul>
              }
            </li>
            <li className='sidebar-item dropdown'>
              <a onClick={this.handleVendorManagement} className={classnames('sidebar-link ', { 'collapsed': this.state.isOpenVendorManagement })}>
                {/* <i className='align-middle' data-feather='users'></i>  */}
                <i className='fa fa-user-lock'></i>
                <span className='align-middle'>Vendors Managements</span>
              </a>
              {this.state.isOpenVendorManagement &&
                <ul className='sidebar-dropdown list-unstyled '>
                  <li className='sidebar-item'><a className='sidebar-link'>Vendors On Boarding</a></li>
                  <li className='sidebar-item'  onClick={() => hashHistory.push('/vendors')}><a className='sidebar-link'>Vendors</a></li>                  <li className='sidebar-item'><a className='sidebar-link'>Vendors Contracts</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Vendors Contracts Followups</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Vendors Users</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Vendors Users Access Controls</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Vendors Accounts</a></li>
                  <li className='sidebar-item'><a onClick={() => hashHistory.push('/ticket')} className='sidebar-link'>Vendors Tickets/Support</a></li>
                  <li className='sidebar-item'><a className='sidebar-link'>Vendor Delivery Locations</a></li>
                  <li className='sidebar-item'><a onClick={() => hashHistory.push('/vendors/branches')} className='sidebar-link'>Vendor Branches</a></li>
                  <li className='sidebar-item'><a className='sidebar-link' onClick = {() => hashHistory.push('/wareHouse')}>Vendor Warehouses/Stores</a></li>
                  <li className='sidebar-item'><a className="sidebar-link" onClick = {() => hashHistory.push('/vendors/items')}>Vendor Items</a></li>     
                  <li className='sidebar-item'><a className="sidebar-link" onClick = {() => hashHistory.push('/vendors/pos/invoices')}>Purchase Orders</a></li>                
                  <li className='sidebar-item'><a className="sidebar-link" onClick = {() => hashHistory.push('/vendors/items/stock')}>Items Stock</a></li>                
                  <li className='sidebar-item'><a className='sidebar-link'  onClick={() => hashHistory.push('/mbaskets')} >Vendor Month Basket</a></li>
                </ul>
              }
            </li>
            <li className='sidebar-item dropdown'>
              <a onClick={this.handleCustomerManagement} className={classnames('sidebar-link ', { 'collapsed': this.state.isOpenCustomerManagement })}>
                {/* <i className='align-middle' data-feather='book-open'></i>  */}
                <i className='fa fa-hand-holding-heart'></i>
                <span className='align-middle'>Customers Management</span>
              </a>
              {this.state.isOpenCustomerManagement &&
                <ul  className='sidebar-dropdown list-unstyled' >
									<li className="sidebar-item"><a className="sidebar-link" onClick={() => hashHistory.push('/customers')}>Customers</a></li>
                </ul>
              }
            </li>


            <li className='sidebar-item dropdown'>
              <a onClick={this.handleCustomerOrdersManagement} className={classnames('sidebar-link ', { 'collapsed': this.state.isOpenCustomerOrdersManagement })} >
                {/* <i className='align-middle' data-feather='grid'></i>  */}
                <i className='fa fa-store'></i>
                <span className='align-middle'>Customer Orders Management</span>
              </a>
              {this.state.isOpenCustomerOrdersManagement &&
                <ul className='sidebar-dropdown list-unstyled '>
                  <li className='sidebar-item'><a className='sidebar-link' >Sales Orders</a></li>
                  <li className='sidebar-item'><a className='sidebar-link' >Sales Order Items</a></li>
                  <li className='sidebar-item'><a className='sidebar-link' >Sales Order Invoices</a></li>
                  <li className='sidebar-item'><a className='sidebar-link' >Sales Order Trackings</a></li>
                  <li className='sidebar-item'><a className='sidebar-link' >Sales Order Item Returns</a></li>
                  <li className='sidebar-item'><a className='sidebar-link' >Sales Order Item Replaces </a></li>
                  <li className='sidebar-item'><a className='sidebar-link' onClick={() => hashHistory.push('/ticket')}>Customers Tickets/Support</a></li> 
                 </ul>
              }
            </li>
            <li className='sidebar-item dropdown'>
              <a onClick={this.handleItemsManagement} className={classnames('sidebar-link ', { 'collapsed': this.state.isOpenItemsManagement })}>
                {/* <i className='align-middle' data-feather='heart'></i>  */}
                <i className='fa fa-boxes'></i>
                <span className='align-middle'>Items Management</span>
              </a>
              {this.state.isOpenItemsManagement && 
              <ul className='sidebar-dropdown list-unstyled'>
                <li className='sidebar-item'><a className='sidebar-link' >Items By Category</a></li>
                <li className='sidebar-item'><a className='sidebar-link' onClick = {() => hashHistory.push('/item_review')}>Item Review Ratings</a></li>
                <li className='sidebar-item'><a className='sidebar-link' >Item Questions Answers</a></li>
                <li className='sidebar-item'><a className='sidebar-link' onClick={() => hashHistory.push('/item_review_reports')}>Item Review Rating Reports</a></li>
              </ul>
              }
            </li>
            <li className='sidebar-item'>
              <a className='sidebar-link'>
                {/* <i className='align-middle' data-feather='check-square'></i>  */}
                <i className='fa fa-tags'></i>
                <span className='align-middle'onClick={() => hashHistory.push('/offer')}>Offers</span>             
                 </a>

            </li>
            <li className='sidebar-item'>
              <a className='sidebar-link' >
                <i className='fa fa-swatchbook'></i> <span className='align-middle'>Banners</span>
              </a>
            </li>

            <li className='sidebar-item '>
              <a className='sidebar-link'>
                <i className='fa fa-ad'></i> <span className='align-middle'>Advertisements</span>
              </a>
            </li>

          </ul>
        </div>
      </nav>

    );
  }
}

export default SidebarComponent;
