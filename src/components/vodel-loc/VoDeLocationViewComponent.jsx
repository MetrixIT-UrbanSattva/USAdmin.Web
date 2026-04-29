/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import { connect } from 'react-redux';

import { PostVoDeliveryLoView } from '../../actions/vodeliverylo/VoDeliveryLoActions'

class VoDelLocationViewComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      viewData: {}
    };
  }

  componentDidMount() {
    this.getVoDelLocationView();
  }

  getVoDelLocationView = () => {
    const reqBody = { recordId: this.props.recordId };
    this.props.PostVoDeliveryLoView(reqBody, (resObj) => {
      if (resObj.status === '200') {
        this.setState({ viewData: resObj.resData.result });
      }
    });
  }

  render() {
    const { voName, lType, lName, desam, rastr, jilla, pincode, hoda } = this.state.viewData;
    return (
      <div>
        <div className='row'>
          <label className='form-label'>Vender: {voName}</label>
          <label className='form-label'>Location Type: {lType}</label>
          <label className='form-label'>	Location Name : {lName}</label>
          <label className='form-label'> Country: {desam}</label>
          <label className='form-label'> State: {rastr}</label>
          <label className='form-label'> District: {jilla}</label>
          <label className='form-label'> Pincode: {pincode}</label>
          <label className='form-label'> Status: {hoda}</label>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({
  VoDelLocationReducer: state.VoDelLocationReducer
});
const mapDistachToProps = (dispatch) => ({
  PostVoDeliveryLoView: (body, cb) => dispatch(PostVoDeliveryLoView(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VoDelLocationViewComponent);
