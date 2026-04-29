/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import { connect } from 'react-redux';
import { PostVndrPoInvoiceViewById } from '../../actions/vopoinvs/VoPoInvsActions'

class VpPoinvsViewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      recordId: this.props.id,
      poInvsView: {}
    };
  }
  componentDidMount() {

    this.getBranchesView();
  }
  getBranchesView = () => {
    const id = this.props.poInv;
    this.props.PostVndrPoInvoiceViewById(id, (resObj) => {
      if (resObj.status === '200') {
        const poInvsView = resObj.resData;
        this.setState({ poInvsView });
      } else {
        this.setState({ poInvsView: [] });
      }
    });
  }
  render() {
    return (
      <div>
        <form id="validation-form">
          <div className='row'>
            <div className='col-12 mb-3'>
              <label>VendorOrganisation</label> : {this.state.poInvsView.voName}<br />
              <label>PO Vendor</label> : {this.state.poInvsView.poVoName}<br />
              <label>PO Vendor GST</label> : {this.state.poInvsView.poVoGst}<br />
              <label>PO CIN</label> : {this.state.poInvsView.poVoCin}<br />
              <label>PO Num</label> : {this.state.poInvsView.poNum}<br />
              <label>PO Date</label> : {this.state.poInvsView.poDtStr}<br />
              <label>PO invoice Num</label> : {this.state.poInvsView.poInvNum}<br />
              <label>PO invoice Date</label> : {this.state.poInvsView.poInvDtStr}<br />
              <label>PO invoice Amount </label> : {this.state.poInvsView.poInvNetAmt}<br />
              <label>Po Bill To Branch Name</label> : {this.state.poInvsView.billTo && this.state.poInvsView.billTo.sName}<br />
              <label>Po Bill To Branch Code</label> : {this.state.poInvsView.billTo && this.state.poInvsView.billTo.sCode}<br />
              <label>Po Bill To Ware House</label> : {this.state.poInvsView.billTo && this.state.poInvsView.billTo.gName}<br />
              <label>Po Ship To Branch Name</label> : {this.state.poInvsView.shipTo && this.state.poInvsView.shipTo.sName}<br />
              <label>Po Ship To Branch Code</label> : {this.state.poInvsView.shipTo && this.state.poInvsView.shipTo.sCode}<br />
              <label>Po Ship To Ware House</label> : {this.state.poInvsView.shipTo && this.state.poInvsView.shipTo.gName}<br />
              <label>Purchase Order Lot Num</label> : {this.state.poInvsView.poDtStr}<br />
              <label>Purchase Order GST %</label> : {this.state.poInvsView.poVoGst}<br />
              <label>Purchase Order Notes</label> : {this.state.poInvsView.notes}<br />
            </div>
          </div>
        </form>

      </div>
    )
  }
}
const mapStateToProps = (state) => ({
  VoBranchesReducer: state.VoBranchesReducer
});
const mapDistachToProps = (dispatch) => ({
  PostVndrPoInvoiceViewById: (id, cb) => dispatch(PostVndrPoInvoiceViewById(id, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VpPoinvsViewComponent);