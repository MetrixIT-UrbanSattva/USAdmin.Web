/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react';
import { connect } from 'react-redux';
import { PostVndrPoInvoiceLinesList } from '../../actions/vopoinvs/VoPoInvsActions';

class VoPoInvsLinesListComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      placement: 'end',
      invoiceLinesList: []
    }
  }
  componentDidMount() {
    this.poInvLinesList();
  }
  poInvLinesList = () => {
    const poInv = this.props.poInv
    const reqBody = { poInv };
    this.props.PostVndrPoInvoiceLinesList(reqBody, (resObj) => {
      if (resObj && resObj.status == '200') {
        this.setState({ invoiceLinesList: resObj.resData });
      }
    })
  };

  render() {
    const { invoiceLinesList } = this.state
    return (
      <div>
        <div className='row'>
          {invoiceLinesList.length > 0 && invoiceLinesList.map((data, i) => {
            return (
              <div className='col-12 mb-3' key={i}>
                <label><strong>Vendor Name</strong></label>       : {data.voName} &nbsp;&nbsp;&nbsp;
                <label><strong>Bill To Branch Name</strong></label>: {data.billTo.sName} &nbsp;&nbsp;&nbsp;
                <label><strong>Bill TO Ware House Name</strong></label> : {data.billTo.gName} &nbsp;&nbsp;&nbsp;
                <label><strong>Ship To Branch Name</strong></label>: {data.shipTo.sName} &nbsp;&nbsp;&nbsp;
                <label><strong>Ship TO Ware House Name</strong></label> : {data.shipTo.gName} &nbsp;&nbsp;&nbsp;
                <label><strong>Item</strong></label>              : {data.itemPeru} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Units</strong></label>        : {data.units} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Code</strong></label>         : {data.itemCode} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Section</strong></label>      : {data.vibagam} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Group</strong></label>        : {data.samuham} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Category</strong></label>     : {data.vargam} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Sub Category </strong></label>: {data.upaVargam} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Type</strong></label>         : {data.rakam} &nbsp;&nbsp;&nbsp;
                <label><strong>Manufacturer</strong></label>      : {data.maker} &nbsp;&nbsp;&nbsp;
                <label><strong>Brand</strong></label>             : {data.make} &nbsp;&nbsp;&nbsp;
                <label><strong>Model</strong></label>             : {data.model} &nbsp;&nbsp;&nbsp;
                <label><strong>Item Common Name</strong></label>  : {data.icn} &nbsp;&nbsp;&nbsp;
                <label><strong>Items Invoice Quantity</strong></label>: {data.iiQty} &nbsp;&nbsp;&nbsp;
                <label><strong>Items Received Quantity</strong></label> : {data.irQty} &nbsp;&nbsp;&nbsp;
                <label><strong>Items Damaged Quantity</strong></label>  : {data.idQty} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit cGst %</strong></label>: {data.pcGst} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit sGst %</strong></label>: {data.psGst} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit iGst %</strong></label>: {data.piGst} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit cGst Amount</strong></label>: {data.pcGstAmt} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit sGst Amount</strong></label>: {data.psGstAmt} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit iGst Amount</strong></label>: {data.piGstAmt} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Unit Cost</strong></label>  : {data.puCost} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Total Unit Cost</strong></label> : {data.ptuCost} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Total cGst Amount </strong></label> : {data.ptcGstAmt} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Total sGst Amount</strong></label> : {data.ptsGstAmt} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Total iGst Amount</strong></label> : {data.ptiGstAmt} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Item Total Cost</strong></label>    : {data.ptCost} &nbsp;&nbsp;&nbsp;
                <label><strong>Procure Net Cost</strong></label> : {data.pNetCost} &nbsp;&nbsp;&nbsp;
              </div>
            )
          })}
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => {
  return {
    PostVndrPoInvoiceLinesList: (body, cb) => dispatch(PostVndrPoInvoiceLinesList(body, cb))
  };
};
export default connect(mapStateToProps, mapDistachToProps)(VoPoInvsLinesListComponent);
