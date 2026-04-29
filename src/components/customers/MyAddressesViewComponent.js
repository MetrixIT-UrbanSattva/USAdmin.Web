/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { PureComponent } from "react";
import { connect } from 'react-redux';
import { postVocAddressView} from '../../actions/customers/CustomersActions';


class MyAddressesViewComponent extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
        viewData: props.viewData ,
    }
  }
  
  componentDidMount = () => {
    const reqBody = this.props._id
    this.props.postVocAddressView(reqBody, (resObj) => {
      if (resObj.status == '200') {
        this.setState({ viewData: resObj.viewData })

      }
    });
  }
 
  render() {
    return (
      <div>
            <div>
              <form id="validation-form">
                <div className='row'>
                  <div className='col-12 mb-3' >
                    <label>Location Name</label> : {this.state.viewData.lName}<br />
                    <label>Customer Name</label> : {this.state.viewData.cName}<br />
                    <label>Mobile Number</label> : {this.state.viewData.cMobCcNum}<br />
                    <label>Email-ID</label> : {this.state.viewData.emID}<br />
                    <label>House Number</label> : {this.state.viewData.intiNum}<br />
                    <label>Street/Area</label> : {this.state.viewData.veedhi}<br />
                    <label>Landmark</label> : {this.state.viewData.lmark}<br />
                    <label>Country</label> : {this.state.viewData.desam}<br />
                    <label>Pincode</label> : {this.state.viewData.pincode}<br />
                    <label>State </label> : {this.state.viewData.rastr}<br />
                    <label>District </label> : {this.state.viewData.jilla}<br />
                    <label>Mandal</label> : {this.state.viewData.mandal}<br />
                    <label>Village </label> : {this.state.viewData.vuru}<br />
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
    postVocAddressView: (body, cb) => dispatch(postVocAddressView(body, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(MyAddressesViewComponent);

