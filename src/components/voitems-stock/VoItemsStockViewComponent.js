/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { PostVndrItemsStockView } from '../../actions/voitems-stock/VoItemsStockActions';

class VoItemsStockViewComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      resData: {}
    }
  }

  componentDidMount = () => {
    const reqBody = { recordId: this.props.recordId };
    this.props.PostVndrItemsStockView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ resData: resObj.resData })
      }
    })
  }

  render() {
    return (
      <div>
        <form id="validation-form">
          <div className='row'>
            <div className='col-12 mb-3'>
              <label >Vendor Name</label>       : {this.state.resData.voName} <br />
              <label>Branch Name</label>       : {this.state.resData.sName} <br />
              <label>Ware House Name</label>   : {this.state.resData.gName} <br />
              <label>Item</label>              : {this.state.resData.itemPeru} <br />
              <label>Item Units</label>        : {this.state.resData.units} <br />
              <label>Item Code</label>         : {this.state.resData.itemCode} <br />
              <label>Sku Number</label>        : {this.state.resData.iSkuNum} <br />
              <label>Catalog Number </label>   : {this.state.resData.icNum} <br />
              <label>HSN Number </label>       : {this.state.resData.iHsnNum} <br />
              <label>Lot Number </label>       : {this.state.resData.iLotNum} <br />
              <label>Batch Number </label>     : {this.state.resData.iBatchNum} <br />
              <label>Barcode</label>           : {this.state.resData.iBarcode} <br />
              <label>Physically Present Quantity</label> : {this.state.resData.ippQty} <br />
              <label> Actual Physically Present Quantity</label> : {this.state.resData.iappQty} <br />
              <label>Booked Quantity</label>    : {this.state.resData.ibQty} <br />
              <label>Committed Quantity</label> : {this.state.resData.icQty} <br />
              <label>Available Quantity</label> : {this.state.resData.iaQty} <br />
              <label>Actual Available Quantity</label> : {this.state.resData.iaaQty} <br />
              <label>Damaged Quantity</label>   : {this.state.resData.idQty} <br />
              <label>Missed Quantity</label>    : {this.state.resData.imQty} <br />
            </div>
          </div>
        </form>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({
  PostVndrItemsStockView: (body, cb) => dispatch(PostVndrItemsStockView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VoItemsStockViewComponent);
