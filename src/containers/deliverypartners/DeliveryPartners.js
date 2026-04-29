/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';

import DelvryPtnrsListComponent from '../../components/deliverypartners/DelvryPtnrsListComponent';
import DelvryPtnrsCreateComponent from '../../components/deliverypartners/DelvryPtnrsCreateComponent';
import { PostDeliveryPartnersList, PostDeliveryPartnersCreate, PutDeliveryPartnersStatusUpdate, PutDeliveryPartnersDelete } from '../../actions/deliverypartners/DeliveryPartnersActions';
import { GetAdminUsersList } from '../../actions/admin_users/AdminUsersActions';
import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';

class DeliveryPartners extends Component {
  constructor(props) {
    super(props);

    this.state = {
      show: false,
      deliveryPrtnrsListData: [],
      deliveryPrtnrsListCount: 0,
      placement: 'end',
      searchString: "",
      activePage: 1,
      pageLimit: '10',
      statusModal: false,
      itemData: {},
      status: 'Active',
      delModal: false,
      dpList: {},

      // create

      vendorOrg: '',
      adminUser: '',
      vndrOrgsList: [],
      admnUsersList: [],
      errorMsg: '',
      refUniqId: '',
    }
  }
  componentDidMount() {
    this.handleUserList(this.state.activePage, this.state.searchString, this.state.pageLimit);
    // create
    this.getVndrOrgList();
    this.getAdminUsersList();
  }
  handleUserList = (activePage, searchString, pageLimit) => {
    const reqBody = {
      activePage: activePage,
      searchStr: searchString,
      pageLimit: pageLimit
    }
    this.props.PostDeliveryPartnersList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ deliveryPrtnrsListData: resObj.resData.result.deliveryPrtnrsListData, deliveryPrtnrsListCount: resObj.resData.result.deliveryPrtnrsListCount })
      } else {
        this.setState({ deliveryPrtnrsListData: [], deliveryPrtnrsListCount: 0 })
      }
    })
  }
  handlePageChange = (activePage) => {
    this.setState({ activePage })
    this.handleUserList(activePage, this.state.searchString, this.state.pageLimit)
  }
  handleShow = () => {
    this.setState({ show: !this.state.show })
  }
  handleClose = () => {
    this.setState({ show: false, vendorOrg: '', adminUser: '', errorMsg: '' });
  }
  hadleChangeSearchStr = (event) => {
    this.setState({ searchString: event.target.value });
    if (event.target.value === '') {
      this.handleUserList(this.state.activePage, '', this.state.pageLimit);
    }
  }
  handleApiCall = () => {
    this.handleUserList(this.state.activePage, this.state.searchString, this.state.pageLimit);
  }
  handleKeyInput = (e) => e.key === "Enter" && (this.handleApiCall());
  handleChangeLimit = (e) => {
    let pageLimit = e.target.value;
    this.setState({ pageLimit, activePage: 1 });
    this.handleUserList(1, this.state.searchString, pageLimit);
  }
  handleChangeStatus = (itemData) => {
    if (itemData.uHoda == "Active") {
      this.setState({ statusModal: true, itemData })
    } else {
      this.setState({ itemData });
      this.handleUpdateStatus("Active", itemData)
    }
  }
  handleUpdateStatus = (status, itemData) => {
    const reqBody = {
      id: itemData._id,
      status
    }
    this.props.PutDeliveryPartnersStatusUpdate(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ statusModal: false })
        this.handleApiCall();
      } else {
        alert("Status Update Failed")
      }
    });
  }
  handleDelete = (list) => {
    this.setState({ delModal: true, dpList: list })
  }
  deleteDpartner = (list) => {
    this.props.PutDeliveryPartnersDelete(list._id, (resObj) => {
      if (resObj.status == '200') {
        this.handleUserList(this.state.activePage, this.state.searchString, this.state.pageLimit);
        this.setState({ delModal: false })
      } else {
        alert('Delete Failed')
      }
    })
  }

  // create==================

  getVndrOrgList = () => {
    const reqBody = {
      activePage: 1,
      pageLimit: 20,
      searchString: ''
    }
    this.props.PostVendorOrganisationList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrOrgsList: resObj.resData.VndrOrgList })
      } else {
        this.setState({ vndrOrgsList: [] });
      }
    });
  }
  getAdminUsersList = () => {
    const reqBody = {
      actPgNum: 1,
      rLimit: 20,
    }
    this.props.GetAdminUsersList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ admnUsersList: resObj.resData.result.admnUsersList });
      } else {
        this.setState({ admnUsersList: [] });
      }
    })
  }
  handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }
  dlvryPartnrCreate = () => {
    if (!this.state.vendorOrg) {
      this.setState({ errorMsg: 'Vendor Name is required' });
    } else if (!this.state.adminUser) {
      this.setState({ errorMsg: 'Admin User is required' });
    } else {
      const vndrData = this.state.vndrOrgsList.filter(item => item._id == this.state.vendorOrg);
      const adminUserData = this.state.admnUsersList.filter(item => item._id == this.state.adminUser);

      const reqBody = {
        vendorOrgId: vndrData[0]._id,
        vendorOrgName: vndrData[0].voName,
        vendorOrgCode: vndrData[0].voCode,
        userId: adminUserData[0]._id,
        idSeq: adminUserData[0].idSeq.seq,
        refUniqueId: adminUserData[0].refUID,
        fullName: adminUserData[0].pName,
        mobCode: adminUserData[0].mobCc || '+91',
        mobNumber: adminUserData[0].mobNum,
        mobCcNumber: adminUserData[0].mobCcNum,
        status: this.state.status
      }
      this.props.PostDeliveryPartnersCreate(reqBody, (resObj) => {
        if (resObj.status == '200') {
          this.handleApiCall();
          this.handleClose();
        } else {
          this.setState({ errorMsg: 'Creation Failed' });
        }
      })
    }
  }
  setStateData = (data) => this.setState({ ...data })

  render() {
    return (
      <div>
        <DelvryPtnrsListComponent state={this.state} handlePageChange={this.handlePageChange} handleShow={this.handleShow} setStateData={this.setStateData} handleUpdateStatus={this.handleUpdateStatus} hadleChangeSearchStr={this.hadleChangeSearchStr}
          handleApiCall={this.handleApiCall} handleKeyInput={this.handleKeyInput} handleChangeLimit={this.handleChangeLimit} handleChangeStatus={this.handleChangeStatus} handleDelete={this.handleDelete} deleteDpartner={this.deleteDpartner} />
        {/* ====create===== */}
        {this.state.show && <DelvryPtnrsCreateComponent state={this.state} handleClose={this.handleClose} dlvryPartnrCreate={this.dlvryPartnrCreate} setStateData={this.setStateData} />}
      </div>
    )
  }
}
const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostDeliveryPartnersList: (body, callback) => dispatch(PostDeliveryPartnersList(body, callback)),
  GetAdminUsersList: (body, cb) => dispatch(GetAdminUsersList(body, cb)),
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  PostDeliveryPartnersCreate: (body, callback) => dispatch(PostDeliveryPartnersCreate(body, callback)),
  PutDeliveryPartnersStatusUpdate: (body, callback) => dispatch(PutDeliveryPartnersStatusUpdate(body, callback)),
  PutDeliveryPartnersDelete: (id, callback) => dispatch(PutDeliveryPartnersDelete(id, callback))
});

export default connect(mapStateToProps, mapDistachToProps)(DeliveryPartners);
