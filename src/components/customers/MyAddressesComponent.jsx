/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React from "react";
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';
import Offcanvas from 'react-bootstrap/Offcanvas';

import { getVocAddressList, putVocAddressDelete, putVocAddressDefault } from '../../actions/customers/CustomersActions';
import MyAddressesEditComponent from "./MyAddressesEditComponent";
import MyAddressesViewComponent from "./MyAddressesViewComponent";
import MyAddressesCreateComponent from "./MyAddressesCreateComponent";


class MyAddressesComponent extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      editAddressModal: false,
      userData: {},
      statesList: [],
      districtsList: [],
      mandals: [],
      villagesList: [],
      userAddress: [],
      oneAddress: {},
      show: false,
      viewShow: false,
      createShow: false,
      id: '',
      vndrOrg: '',
      vndrOrgName: '',
      vndrOrgCode: '',
      refUniqueId: '',
      contactMobCC: '+91',
      placement: 'end',
      locationName: "",
      contactName: '',
      contactMobNumber: '',
      emailID: '',
      houseNumber: "",
      street: "",
      landmark: "",
      countryCode: "",
      pincode: "",
      stateCode: "",
      districtCode: "",
      district: "",
      mandal: "",
      village: "",
      coOrdinates: "",
      errorMessage: '',
      custData: {},
      isDefault: {},
      viewData: {},
      resData: {},
      deleteAddressModal: false
    }
  }

  componentDidUpdate(prevProps, prevState) {
    const userData = this.props.userData; const preUserData = prevProps.userData;
    if (userData._id !== preUserData._id) {
      this.setState({ custData: userData });
    } 
  }

  handleShow = () => {
    this.setState({ createShow: !this.state.createShow })
  }
  handleCloseOffCanvas = () => {
    this.setState({ show: false, viewShow: false, createShow: false });
  }

  handleClose = () => {
    this.setState({ editAddressModal: false, deleteAddressModal: false })
  }
  editAddress = (item) => {
    const resData = item;
    this.setState({ resData, editAddressModal: true })
  }

  deleteAddress = (item) => {
    const oneAddress = item
    const id = item._id
    this.setState({ oneAddress, id, deleteAddressModal: true })
  }
  viewAddress = (item) => {
    const viewData = item;
    this.setState({ viewData, viewShow: true })
  }

  handleDelete = () => {
    const id = this.state.id
    this.props.putVocAddressDelete(id, (resObj) => {
      if (resObj.status == '200') {
        this.props.vocAddressList()
        this.setState({ deleteAddressModal: false })
      } else {
        this.setState({ deleteAddressModal: true })
      }
    });
  }

  setDefaultChange = (id, e) => {
    let isDefault = { ...this.state.isDefault };
    isDefault[id] = e.target.checked
    this.setState({ isDefault });
    this.props.putVocAddressDefault(id, (resObj) => {
      if (resObj.status == '200') {
        setTimeout(() => {
          this.props.vocAddressList();
          this.setState({ isDefault: {} })
        }, 100)
      }
    })
  }

  render() {
    return (
      <div>
        <div>
          <div className="card-header">
            <div className="float-end">
              <a className='btn btn-primary float-end mt-n1' data-bs-toggle='offcanvas' data-bs-target='#offcanvasRight' aria-controls='offcanvasRight' onClick={this.handleShow}>
                <i className='fas fa-plus'></i> Create Address
              </a>
            </div>
            <h5 className="card-title mb-0">My Addresses</h5>
          </div>
          <div className="card-body py-4">
            <div className=" row d-flex col-sm-12">
              {this.props.userAddress.length > 0 ? this.props.userAddress.map((item, i) => {
                const intiNum = item.intiNum ? item.intiNum + "," : ''
                const veedhi = item.veedhi ? item.veedhi + "," : ''
                const lmark = item.lmark ? item.lmark + "," : ''
                const vuru = item.vuru ? item.vuru + "," : ''
                const mandal = item.mandal ? item.mandal + "," : ''
                const jilla = item.jilla ? item.jilla + "," : ''
                const rastr = item.rastr ? item.rastr + "," : ''
                const pincode = item.pincode ? item.pincode + "," : ''
                const desam = item.desam ? item.desam + "," : ''
                return (
                  <div className="card bg-light col-md-5 m-2 " key={item._id}>
                    <div className="card-body d-flex flex-column gap-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">Home</h5>
                        <div className="row text-end justify-content-end d-flex">
                          <p className="col-sm-2"><a onClick={() => this.editAddress(item)}> <i className="fa fa-fw fa-edit "></i></a></p>
                          <p className="col-sm-2"><a onClick={() => this.viewAddress(item)}> <i className="fa fa-fw fa-eye "></i></a></p>
                          <p className="col-sm-4"><a onClick={() => this.deleteAddress(item)}><i className="fa fa-trash fa-trash me-2"></i></a></p>
                        </div>
                      </div>
                      <div>
                        <div>{item.cName}</div>
                        <p>{intiNum + veedhi + lmark + vuru + mandal + jilla + rastr + pincode + desam}</p>
                        <div>
                          <i className="fa fa-fw fa-phone me-2"></i> {item.cMobCcNum}
                        </div>
                      </div>
                      <div>
                        <a><input type="checkbox" className="form-check-input"
                          checked={item.isDefault ? true : this.state.isDefault[item._id] == true ? true : false}
                          onChange={(e) => this.setDefaultChange(item._id, e)} />Set as default</a>
                      </div>
                    </div>
                  </div>
                )
              }
              )
                : <div className='text-center'>No Data</div>}
            </div>
          </div>
        </div>

        {/* Off Canvas Start */}
        <Offcanvas show={this.state.viewShow} onHide={this.handleCloseOffCanvas} placement={this.state.placement} className='me-2'>
          <Offcanvas.Header closeButton onClick={this.handleCloseOffCanvas}>
            <Offcanvas.Title>Address View</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <MyAddressesViewComponent viewData={this.state.viewData} />
          </Offcanvas.Body>
        </Offcanvas>

        <Offcanvas show={this.state.createShow} onHide={this.handleCloseOffCanvas} placement={this.state.placement} className='me-2'>
          <Offcanvas.Header closeButton onClick={this.handleCloseOffCanvas}>
            <Offcanvas.Title>Address Create</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <MyAddressesCreateComponent usrId={this.props.usrId} userData={this.props.userData} vocAddressList={this.props.vocAddressList} handleCloseOffCanvas={this.handleCloseOffCanvas} />
          </Offcanvas.Body>
        </Offcanvas>
        {/* Edit Modal */}
        <Modal show={this.state.editAddressModal} onHide={this.handleClose} className='modal-lg'>
          <Modal.Header closeButton>
            <Modal.Title>Edit Address</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <MyAddressesEditComponent resData={this.state.resData} vocAddressList={this.props.vocAddressList} handleClose={this.handleClose} />
          </Modal.Body>
          <Modal.Footer>
          </Modal.Footer>
        </Modal>
        {/* Delete Modal  */}
        <Modal show={this.state.deleteAddressModal} onHide={this.handleClose} className='modal-s'>
          <Modal.Header closeButton>
            <Modal.Title>Delete Address</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <h5>Are you sure want to delete {this.state.oneAddress.cName} Address</h5>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={this.handleDelete}>
              Yes
            </Button>
            <Button variant="primary" onClick={this.handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    );
  }

}

const mapStateToProps = (state) => ({
  VoUserView: state.VoUserView
});

const mapDistachToProps = (dispatch) => ({
  getVocAddressList: (usrId, cb) => dispatch(getVocAddressList(usrId, cb)),
  putVocAddressDelete: (id, cb) => dispatch(putVocAddressDelete(id, cb)),
  putVocAddressDefault: (id, cb) => dispatch(putVocAddressDefault(id, cb)),
});

export default connect(mapStateToProps, mapDistachToProps)(MyAddressesComponent);

