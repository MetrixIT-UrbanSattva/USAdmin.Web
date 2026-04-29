/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { Component } from 'react'
import { connect } from 'react-redux';
import Accordion from 'react-bootstrap/Accordion';

import { PostVendorOrganisationList } from '../../actions/vendororgs/VendorOrganisationAction';
import { PostVndrOrgItemUnitsList } from '../../actions/vendorItems/VendorItemsActions';
import { getVocUsersList } from '../../actions/customers/CustomersActions';
import { PostItemReviewRatingCreate } from '../../actions/itemReviewRatings/ItemReviewRatingActions';

class ItemReviewRatingCreateComponent extends Component {
  constructor(props) {
    super(props);

    this.state = {
      show: false,
      errorMsg: '',
      searchString: "",
      placement: 'end',
      vendorOrg: '',
      vndrOrgsList: [],
      vndrItem: '',
      vndrItemList: [],
      customerUser: '',
      vndrCustomerList: [],
      displayStatus: '',
      status: '',
      hodaNotes: '',
      errorMsg: '',
      helpflCount: '',
      itemRating: '',
      review: '',
      reviewTitle: '',
    }
  }
  componentDidMount() {
    this.getVndrOrgList();
  }
  handleShow = () => {
    this.setState({ show: !this.state.show })
  }
  handleClose = () => {
    this.setState({ show: false, vendorOrg: '', customerUser: '', vndrItem: '', itemRating: '', displayStatus: '', hCount: '', errorMsg: '' });
  }
  handleOpenDrawer = () => {
    this.setState({
      enableDrawer: !this.state.enableDrawer
    })
  }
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
  handleVendorChange = (e) => {
    this.setState({ vendorOrg: e.target.value, errorMsg: '' });
    this.getVndrsOrgsItemUnitList(e.target.value);
    this.getvndrCustomerList(e.target.value);
  }
  getvndrCustomerList = (vndrId) => {
    const reqBody = {
      vendorOrgId: vndrId,
      actPgNum: 1,
      rLmt: 20,
      searchStr: ''
    }
    this.props.getVocUsersList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrCustomerList: resObj.resData.vocUsrsList })
      } else {
        this.setState({ vndrCustomerList: [] })
      }
    });
  }
  getVndrsOrgsItemUnitList = (vndrId) => {
    const reqBody = {
      vendorOrgId: vndrId,
      crntPgNum: 1,
      pageLimit: 20,
      searchStr: ''
    }
    this.props.PostVndrOrgItemUnitsList(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ vndrItemList: resObj.resData.result.voItemUnitsListData })
      } else {
        this.setState({ vndrItemList: [] })
      }
    });
  }
  itemReviewRatingCreate = () => {
    if (!this.state.vendorOrg) {
      this.setState({ errorMsg: 'Vendor Name is required' });
    } else if (!this.state.customerUser) {
      this.setState({ errorMsg: 'Customer Details is required' });
    } else if (!this.state.vndrItem) {
      this.setState({ errorMsg: 'Item Details is required' });
    } else if (!this.state.itemRating) {
      this.setState({ errorMsg: 'Rating is required' });
    } else if (!this.state.status) {
      this.setState({ errorMsg: 'status is required' });
    } else if (!this.state.hodaNotes) {
      this.setState({ errorMsg: 'status Notes is required' });
    } else if (!this.state.helpflCount) {
      this.setState({ errorMsg: 'HelpFull Count is required' });
    } else {
      const vndrData = this.state.vndrOrgsList.filter(item => item._id === this.state.vendorOrg);
      const customerUserData = this.state.vndrCustomerList.filter(item => item._id === this.state.customerUser);
      const itemData = this.state.vndrItemList.filter(item => item._id === this.state.vndrItem)
      const reqBody = {
        vendorOrgId: vndrData[0]._id,
        vendorOrgName: vndrData[0].voName,
        vendorOrgCode: vndrData[0].voCode,
        userId: customerUserData[0]._id,
        refUniqueId: customerUserData[0].refUID,
        fullName: customerUserData[0].pName,
        emailId: customerUserData[0].emID,
        mobCcNumber: customerUserData[0].mobCcNum,
        item: itemData[0].item,
        vendorItem: itemData[0]._id,
        vendorItemCode: itemData[0].voiCode,
        itemCode: itemData[0].itemCode,
        rating: this.state.itemRating,
        status: this.state.status,
        review: this.state.review,
        reviewTitle: this.state.reviewTitle,
        helpflCount: this.state.helpflCount,
        hodaNotes: this.state.hodaNotes,
        displayStatus: this.state.status == 'Approved' ? 'Active' : this.state.status == 'Rejected' ? 'Inactive' : 'Created'
      }
      this.props.PostItemReviewRatingCreate(reqBody, (resObj) => {
        if (resObj.status == '200') {
          this.props.handleApiCall();
          this.props.handleClose();
        } else {
          this.setState({ errorMsg: 'Creation Failed' });
        }
      })
    }
  }
  render() {
    return (
      <div>
        <Accordion defaultActiveKey='0'>
          <Accordion.Item eventKey='0'>
            <Accordion.Header>Item Review Rating Create</Accordion.Header>
            <Accordion.Body>
              <form id='validation-form'>
                <div className='row'>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Vendor Name<span className='text-danger'>*</span></label>
                      <div className='d-flex'>
                        <select className="form-control border-left-0" value={this.state.vendorOrg} onChange={this.handleVendorChange}>
                          <option value=''>Select Vendor Name</option>
                          {this.state.vndrOrgsList.length > 0 && this.state.vndrOrgsList.map((item, i) =>
                            <option key={i} value={item._id}>{item.voName}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Customer<span className='text-danger'>*</span></label>
                      <div className='d-flex'>
                        <select className="form-control border-left-0" value={this.state.customerUser} onChange={(e) => this.setState({ customerUser: e.target.value, errorMsg: '' })}>
                          <option value=''>Select Customer Details</option>
                          {this.state.vndrCustomerList.length > 0 && this.state.vndrCustomerList.map((item, i) =>
                            <option key={i} value={item._id}>{item.pName}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Item<span className='text-danger'>*</span></label>
                      <div className='d-flex'>
                        <select className="form-control border-left-0" value={this.state.vndrItem} onChange={(e) => this.setState({ vndrItem: e.target.value, errorMsg: '' })}>
                          <option value=''>Select Items</option>
                          {this.state.vndrItemList.length > 0 && this.state.vndrItemList.map((item, i) =>
                            <option key={i} value={item._id}>{item.itemPeru + '-' + item.units}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Rating<span className='text-danger'>*</span></label>
                      <select className='form-control' placeholder='Gender' value={this.state.itemRating} onChange={(e) => this.setState({ itemRating: e.target.value, errorMsg: '' })}>
                        <option value=''>Select</option>
                        <option value='1'>1</option>
                        <option value='2'>2</option>
                        <option value='3'>3</option>
                        <option value='4'>4</option>
                        <option value='5'>5</option>
                      </select>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className="mb-3 error-placeholder">
                      <label className="form-label">Status<span className='text-danger'>*</span></label>
                      <div className='d-flex'>
                        <select className="form-control border-left-0" value={this.state.status} onChange={(e) => this.setState({ status: e.target.value, errorMsg: '' })}>
                          <option value=''>Select</option>
                          <option value='New'>New</option>
                          <option value='Assigned'>Assigned</option>
                          <option value='Inprocess'>Inprocess</option>
                          <option value='Esculated'>Esculated</option>
                          <option value='Approved'>Approved</option>
                          <option value='Rejected'>Rejected</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='mb-3 error-placeholder'>
                    <label className='form-label'>Review Title </label>
                    <input type='text' className='form-control' value={this.state.reviewTitle} onChange={(e) => this.setState({ reviewTitle: e.target.value})} />
                  </div>
                </div>
                <div className='row'>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Status Notes<span className='text-danger'>*</span></label>
                      <textarea className='form-control' name='validation-text' value={this.state.hodaNotes} onChange={(e) => this.setState({ hodaNotes: e.target.value, errorMsg: '' })}></textarea>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>Review Description </label>
                      <textarea className='form-control' name='validation-text' value={this.state.review} onChange={(e) => this.setState({ review: e.target.value })} ></textarea>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-3 error-placeholder'>
                      <label className='form-label'>HelpFull Count<span className='text-danger'>*</span></label>
                      <select className='form-control' value={this.state.helpflCount} onChange={(e) => this.setState({ helpflCount: e.target.value, errorMsg: '' })}>
                        <option value=''>Select</option>
                        <option value='0'>0</option>
                        <option value='1'>1</option>
                        <option value='2'>2</option>
                        <option value='3'>3</option>
                        <option value='4'>4</option>
                        <option value='5'>5</option>
                        <option value='6'>6</option>
                        <option value='7'>7</option>
                        <option value='8'>8</option>
                        <option value='9'>9</option>
                        <option value='10'>10</option>
                      </select>
                    </div>
                  </div>
                </div>
                <p className='text-danger text-center'>{this.state.errorMsg}</p>
                <div className='text-danger text-center'></div>
                <div className='text-center'>
                  <button type="button" className="btn btn-primary btn-sm" onClick={this.itemReviewRatingCreate}>Submit</button>
                </div>
              </form>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>
    )
  }
}
const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostVendorOrganisationList: (body, cb) => dispatch(PostVendorOrganisationList(body, cb)),
  PostVndrOrgItemUnitsList: (body, cb) => dispatch(PostVndrOrgItemUnitsList(body, cb)),
  getVocUsersList: (body, cb) => dispatch(getVocUsersList(body, cb)),
  PostItemReviewRatingCreate: (body, cb) => dispatch(PostItemReviewRatingCreate(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(ItemReviewRatingCreateComponent);