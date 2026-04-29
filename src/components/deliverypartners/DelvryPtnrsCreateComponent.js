/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { Component } from 'react'
import Accordion from 'react-bootstrap/Accordion';
import Offcanvas from 'react-bootstrap/Offcanvas';


class DelvryPtnrsCreateComponent extends Component {
  render() {
    const { show, placement, vendorOrg, adminUser, vndrOrgsList, admnUsersList, errorMsg, status } = this.props.state;
    const { handleClose, dlvryPartnrCreate, setStateData } = this.props;
    return (
      <div>
        <Offcanvas show={show} onHide={handleClose} placement={placement} className="me-2">
          <Offcanvas.Header closeButton onClick={handleClose}>
            <Offcanvas.Title>Offcanvas</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Delvery Partners Create</Accordion.Header>
                <Accordion.Body>
                  <form id="validation-form">
                    <div className='row'>
                      <div className='col-4'>
                        <div className="mb-3 error-placeholder">
                          <label className="form-label">Vendor Name<span className='text-danger'>*</span></label>
                          <div className='d-flex'>
                            <select className="form-control border-left-0" value={vendorOrg} onChange={(e) => { setStateData({ vendorOrg: e.target.value, errorMsg: '' }) }}>
                              <option value=''>Select Vendor Name</option>
                              {vndrOrgsList.length > 0 && vndrOrgsList.map((item, i) =>
                                <option key={i} value={item._id}>{item.voName}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className='col-4'>
                        <div className="mb-3 error-placeholder">
                          <label className="form-label">Admin Users<span className='text-danger'>*</span></label>
                          <div className='d-flex'>
                            <select className="form-control border-left-0" value={adminUser} onChange={(e) => { setStateData({ adminUser: e.target.value, errorMsg: '' }) }}>
                              <option value=''>Select Admin User</option>
                              {admnUsersList.length > 0 && admnUsersList.map((item, i) =>
                                <option key={i} value={item._id}>{item.pName}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className='col-4'>
                        <div className="mb-3 error-placeholder">
                          <label className="form-label">Status</label>
                          <div className='d-flex'>
                            <select className="form-control border-left-0" value={status} onChange={(e) => { setStateData({ status: e.target.value }) }}>
                              <option value='Active'>Active</option>
                              <option value='Inactive'>Inactive</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className='text-danger text-center'>{errorMsg}</div>
                    <div className='text-center'>
                      <button type="button" className="btn btn-primary btn-sm" onClick={dlvryPartnrCreate}>Create</button>
                    </div>
                  </form>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Offcanvas.Body>
        </Offcanvas>
        {/* Off Canvas End */}
      </div>
    )
  }
}
export default DelvryPtnrsCreateComponent;



