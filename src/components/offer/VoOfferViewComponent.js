/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */
import React, { Component } from 'react'
import { connect } from 'react-redux';
import moment from 'moment';

import { postOfferView } from '../../actions/offer/VoOffers';

class VoOfferViewComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      resData: {}
    }
  }

  componentDidMount = () => {
    const reqBody = {recordId: this.props.recordId};
    this.props.postOfferView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ resData: resObj.resData.result });
      } else {
        this.setState({ resData: {}});
      }
    })
  }

  render() {
    const{voName, voCode, oType, oName, oCode, oAccess, oaName, desam, desamCode, pincode, rastr, rastrCode, jilla, jillaCode, osDtStr, oeDtStr, oMinPur, oDisc, oMaxAmt, oDesc} = this.state.resData
    return (
      <div>
        <form id="validation-form">
          <div className='row'>
            <div className='col-12 mb-3'>
            <label>Vendor Name</label> : {voName}<br />
              <label>Vendor Code</label> : {voCode}<br />
              <label>Offer Type</label> :{oType}<br />
              <label>offer Name</label> :{oName}<br />
              <label>Offer Code</label> :{oCode}<br />
              <label>offer Access Applied</label> :{oAccess}<br />
              <label>Offer Access Name</label> :{oaName}<br />
              <label>Country</label> :{desam}<br />
              <label>CountryCode</label> :{desamCode}<br />
              <label>Pincode</label> :{pincode}<br />
              <label>State</label> :{rastr}<br />
              <label>StateCode</label> :{rastrCode}<br />
              <label>District</label> :{jilla}<br />
              <label>DistrictCode</label> :{jillaCode}<br />
              <label>Offer Start date</label> :{moment(osDtStr).format('YYYY-MM-DD')}<br />
              <label>Offer End date</label> :{oeDtStr ? moment(oeDtStr).format('YYYY-MM-DD') : ''}<br />
              <label>Offer Min Purchese</label> :{oMinPur}<br />
              <label>Offer Discount</label> :{oDisc}<br />
              <label>Offer Max Amount</label> :{oMaxAmt}<br />
              <label>Offer Description</label>:{oDesc}<br />
            </div>
          </div>
        </form>
      </div>
    )
  }
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  postOfferView: (body, cb) => dispatch(postOfferView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(VoOfferViewComponent);
