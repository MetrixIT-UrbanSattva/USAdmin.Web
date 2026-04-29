import React from 'react';
import { connect } from 'react-redux';

import { PostWarehouseView } from '../../actions/vowh/VoWarehouseActions';

class WarehouseViewComponent extends React.Component {
  constructor(props) {
    super(props);
    const viewData = props.viewData
    this.state = {
      show: false,
      placement: 'end',
      id: viewData._id,
      wareHouseData: {}
    }
  }

  componentDidMount() {
    this.wareHouseView();
  }

  wareHouseView = () => {
    const id = this.state.id;
    const reqBody = {id}
    this.props.PostWarehouseView(reqBody, resObj => {
      if (resObj.status == '200') {
        this.setState({ wareHouseData: resObj.resData.result })
      } else {
        this.setState({ wareHouseData: {} })
      }
    });
  }

  handleShow = () => {
    this.setState({ show: !this.state.show })
  }

  handleClose = () => {
    this.setState({ show: false });
  }

  render() {
    return (
      <div>
      <form id="validation-form">
      <div className='row'>
      <div className='col-12 mb-3'>
      <label>Vendor Organization</label> : {this.state.wareHouseData.vndrOrg}<br />
      <label>Branch Name</label> : {this.state.wareHouseData.sName}<br />
      <label>Branch Mobile</label> : {this.state.wareHouseData.sMobCcNum}<br />
      <label>Branch Email</label> : {this.state.wareHouseData.sEmID}<br />
      <label>Warehouse Type</label> : {this.state.wareHouseData.gType}<br />
      <label>Warehouse Name</label> : {this.state.wareHouseData.giddangi}<br />
      <label>Warehouse Code</label> : {this.state.wareHouseData.gCode}<br />
      <label>Warehouse Contact Person </label> : {this.state.wareHouseData.cp}<br />
      <label>Warehouse Mobile Number </label> : {this.state.wareHouseData.mobNum}<br />
      <label>Mobile Code </label> : {this.state.wareHouseData.mobCc}<br />
      <label>Mobile Number with code</label> : {this.state.wareHouseData.mobCcNum}<br />
      <label>Alternative Mobile Number </label> : {this.state.wareHouseData.altMobNum}<br />
      <label>Email Id </label> : {this.state.wareHouseData.emID}<br />
      <label>Alternative Email Id</label> : {this.state.wareHouseData.altEmID}<br />
      <label>Status</label> : {this.state.wareHouseData.gHoda}<br />
      <label>Location Name</label> : {this.state.wareHouseData.lName}<br />
      <label>House No</label> : {this.state.wareHouseData.intiNum}<br />
      <label>LandMark</label> : {this.state.wareHouseData.lmark}<br />
      <label>Street/Area</label> : {this.state.wareHouseData.veedhi}<br />
      <label>Country </label> : {this.state.wareHouseData.desam}<br />
      <label>Pincode </label> : {this.state.wareHouseData.pincode}<br />
      <label>State</label> : {this.state.wareHouseData.rastr}<br />
      <label>District</label> : {this.state.wareHouseData.jilla}<br />
      <label>Mandal</label> : {this.state.wareHouseData.mandal}<br />
      <label>Village / Area Locality</label> : {this.state.wareHouseData.vuru}<br />
      </div>
      </div>
      </form>
      </div>
      )}   
  }

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => ({
  PostWarehouseView: (body, cb) => dispatch(PostWarehouseView(body, cb))
});

export default connect(mapStateToProps, mapDistachToProps)(WarehouseViewComponent);