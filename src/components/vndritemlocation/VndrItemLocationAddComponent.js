

/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';

import { PostVoItemDelLocationsCreate } from '../../actions/vndritemlocation/VndrAddLocationActions';
import { PostVoDeliveryLoList } from '../../actions/vodeliverylo/VoDeliveryLoActions'


class VndrItemLocationComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      placement: 'end',
      location: '',
      vndrItemLocation: [],
      vndrLocation: {},
      itemData: this.props.itemData,
      addItemLoc: '',
      curntPgNum: 1,
      rLmt: 10,
      status: '',
      searchStr: '',
      locData: [{ index: Math.random(), type: '', status: '', vndrLocation: {} }],
      locId: '',
      vndrOrg: '',
      vndrName: '',
      vndrCode: '',
      status: '',
      errorMsg: '',
      crntPgNum: 1,
      searchStr: '',
      pageLimit: 10,
      errorMsg: ''
    };
  }
  componentDidMount() {
    const { curntPgNum, rLmt, searchStr } = this.state
    this.itemsAddLocation(curntPgNum, rLmt, searchStr);
  }

  itemsAddLocation = (curntPgNum, rLmt, searchStr) => {
    const reqBody = { curntPgNum, rLmt, searchStr };
    this.props.PostVoDeliveryLoList(reqBody, resObj => {
      if (resObj.status == '200') {
        const vndrItemLocation = resObj.resData.result.deliveryLocationList.filter(data => data.hoda == 'Active')
        this.setState({ vndrItemLocation });
      } else {
        this.setState({ vndrItemLocation: [] });
      }
    });
  }

  handleChange = (e, idx, value) => {
     const { vndrItemLocation } = this.state;
    let locData = [...this.state.locData];
    if (value === 'type') {
      const vndrLocation = e.target.value && vndrItemLocation.find(data => data._id == e.target.value);
      locData[idx][value] = e.target.value;
      locData[idx]["vndrLocation"] = e.target.value ? vndrLocation : {}
      this.setState({ locData, locId: e.target.value, errorMsg: '' })
    } else {
      locData[idx][value] = e.target.value;
      this.setState({ locData, status: e.target.value, errorMsg: '' })
    } 
  }

  handleCreate = () => {
    this.handleItemLocVldn(this.state.locData, 0, locData => {
      if (locData == 'Success') {
        const { itemData, locData } = this.state
        const reqBody = { itemData, locData }
        this.props.PostVoItemDelLocationsCreate(reqBody, resObj => {
          if (resObj.status == '200') {
            this.props.vndItmLocList()
            this.props.handleClose();
          } else if (resObj.status == '202') {
            this.setState({ errorMsg: resObj.resData.message });
          } else {
            alert("Create Failed")
          }
        })
      }
    })
  }
  handleItemLocVldn = (locData, k, callback) => {
    if (k < locData.length) {
      if (!locData[k].type) {
        this.setState({ errorMsg: 'Location Name is required' });
        callback('Failed');
      } else if (!locData[k].status) {
        this.setState({ errorMsg: 'Status is required' });
        callback('Failed');
      } else {
        this.handleItemLocVldn(locData, k + 1, callback);
      }
    } else {
      callback('Success');
    }
  }

  addLocation = (e) => {
    const { locData } = this.state;
    const data = { index: Math.random(), type: '', status: '', vndrLocation: {} };
    const arrayData = [...locData, data];
    this.setState({ locData: arrayData });

  }

  deleteItemUnit = (val) => {
    const data = this.state.locData.filter(r => r !== val);
    this.setState({ locData: data })
  }

  handleShow = () => {
    this.setState({ show: !this.state.show });
  }
  handleClose = () => {
    this.setState({ show: false });
  }

  render() {
    const { locData, status, locId } = this.state;
    return (
      <div className='wrapper'>
        <div className='main'>
          <div className="container-fluid p-0">

            {locData.length > 0 && locData.map((val, idx) => {
              const vndrLocation = val.vndrLocation && val.vndrLocation._id ? val.vndrLocation : {}
              return (
                <div className="row" key={idx}>
                  <div className="col-12">
                    <div className="card">
                      <div className="card-body">
                        <div className='dataTables_wrapper dt-bootstrap5 no-footer'>
                          <div className="row mb-3">
                            <div className='col-sm-4'>
                              <label className=' h5 form-label'> Delivery Location </label>
                              <select className='form-control' value={val.type} onChange={(e) => this.handleChange(e, idx, "type")} >
                              <option value=''>Location Name- Location Type</option>
                                {this.state.vndrItemLocation && this.state.vndrItemLocation.map((data, i) => <option key={i} value={data._id}>{data.lName + '-' + data.lType}</option>)}
                              </select>
                            </div>
                            <div className='col-sm-4'>
                              <label className='h5 form-label'>Status </label>
                              <select className='form-control' value={val.status} onChange={(e) => this.handleChange(e, idx, "status")}>
                                <option value=''>Select</option>
                                <option value='Active'>Active</option>
                                <option value='Inactive'>Inactive</option>
                              </select>
                            </div>

                          </div>

                          <div className='table-rasponsive'>
                            <table className="table">
                              <thead>
                                <tr>
                                  <th scope="col">Location Name</th>
                                  <th scope="col">Location Type</th>
                                  <th scope="col">Country</th>
                                  <th scope="col">State</th>
                                  <th scope="col">District</th>
                                  <th scope="col">Pincode</th>
                                  <th scope="col">Status</th>

                                </tr>
                              </thead>

                              <tbody>
                                <tr>
                                  <td scope="col">{vndrLocation.lName}</td>
                                  <td scope="col">{vndrLocation.lType}</td>
                                  <td scope="col">{vndrLocation.desam}</td>
                                  <td scope="col">{vndrLocation.rastr}</td>
                                  <td scope="col">{vndrLocation.jilla}</td>
                                  <td scope="col">{vndrLocation.pincode}</td>
                                  <td scope="col">{vndrLocation.hoda}</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div className='col-sm-1'>
                            <div className='pt-2 mt-3'>
                              {
                                idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => this.deleteItemUnit(val))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>
                              }
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>)
            })}
            <div className="col-sm-3">
              {locId && status && <div className='mb-1'>
                <button type='button' className='btn btn-sm btn-primary' onClick={this.addLocation}><i className="fa fa-plus"></i> Add </button>
              </div>}
            </div>
            <center>
              <p className='text-danger'>{this.state.errorMsg}</p>
              <div className='mt-5'>
                <button type="Submitsubmit" onClick={this.handleCreate} className="btn btn-primary" > Create </button>
              </div>
            </center>
          </div>
        </div>
      </div>
      //   </Modal.Body>
      //   <Modal.Footer>
      //   </Modal.Footer>
      // </Modal>

    );
  }

}
const mapStateToProps = (state) => ({});
const mapDistachToProps = (dispatch) => ({

  PostVoDeliveryLoList: (body, cb) => dispatch(PostVoDeliveryLoList(body, cb)),
  PostVoItemDelLocationsCreate: (body, cb) => dispatch(PostVoItemDelLocationsCreate(body, cb)),

});

export default connect(mapStateToProps, mapDistachToProps)(VndrItemLocationComponent);


