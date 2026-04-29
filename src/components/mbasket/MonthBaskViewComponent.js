/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { PureComponent } from "react";
import { connect } from 'react-redux';
import { GetVoMonthBasketView } from '../../actions/mbaskets/MonthBasketsActions';


class MonthBaskViewComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      viewData: props.viewData,
      mBaskData: {}
    }
  }

  componentDidMount = () => {
    const reqBody = { recordId: this.props.recordId }
    this.props.GetVoMonthBasketView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ mBaskData: resObj.resData.result });
      }
    });
  }

  render() {
    const { mBaskData } = this.state;
    return (
      <div>
        <div>
          <h5>Month basket View</h5>
          <form id="validation-form">
            <div className='row'>
              <div className='col-12 mb-3' >
                <label>Basket Name</label> : {mBaskData.bName}<br />
                <label>Basket Type</label> : {mBaskData.bType}<br />
                <label>Bt Seq </label> : {mBaskData.btSeq}<br />
                <label>Status</label> :  {mBaskData.hoda}<br />
                <label>Country</label> : {mBaskData.desam ? mBaskData.desam : ''}<br />
                <label>State </label> :  {mBaskData.rastr ? mBaskData.rastr : ''}<br />
                <label>District </label> : {mBaskData.jilla ? mBaskData.jilla : ''}<br />
                <label>Mandal</label> : {mBaskData.mandal ? mBaskData.mandal : ''}<br />
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }
}

const mapStateToProps = () => ({});

const mapDistachToProps = (dispatch) => ({
  GetVoMonthBasketView: (body, cb) => dispatch(GetVoMonthBasketView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(MonthBaskViewComponent);

