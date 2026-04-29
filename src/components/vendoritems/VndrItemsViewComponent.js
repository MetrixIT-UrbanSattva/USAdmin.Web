/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useEffect, useState } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { connect } from 'react-redux';

import { PostVndrItemView } from '../../actions/vendorItems/VendorItemsActions';
import VndrItemsUnitsViewComponent from '../vendoritems/VndrItemsUnitsViewComponent';
import VndrItemsEditComponent from './VndrItemsEditComponent';

const VndrItemsViewComponent = (props) => {
  const placement = 'end';
  const [vndrOrgsItemData, setVndrOrgsItemData] = useState({});
  const [vndrItemUnitsData, setVndrItemUnitsData] = useState([]);
  const [vndrOrgsItemFlsData, setVndrOrgsItemFlsData] = useState([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    getVendorItemViewData();
  }, [props.itemId]);

  const getVendorItemViewData = () => {
    props.PostVndrItemView(props.itemId, (resObj) => {
      if (resObj.status == '200') {
        setVndrOrgsItemData(resObj.resData.result.vndrOrgsItemData)
        setVndrItemUnitsData(resObj.resData.result.vndrOrgsItemUnitsData)
        setVndrOrgsItemFlsData(resObj.resData.result.vndrOrgsItemFlsData)
      } else {
        setVndrOrgsItemData({})
      }
    });
  }
  const onClose = () => {
    setShow(false);
  }

  return (
    <div>
      {/* Off Canvas Start */}
      <Offcanvas show={props.viewShow} onHide={props.onHide} placement={placement} className="me-2">
        <Offcanvas.Header closeButton onClick={props.onHide}>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div>
            <div className='row'>
              <div className='col'>
                <div className='card mb-2'>
                  <div className='card-header bg-soft-violet'>
                    <h3 className='mx-5'>Vendor Item Details</h3>
                    <a className='me-2' data-bs-toggle="modal" data-bs-target="#defaultModalPrimary"><i className="fa fa-edit" onClick={() => setShow(true)}></i></a>
                  </div>
                  <div className='card-body pb-0'>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item</h6>
                      </div>
                      <div className='col-4 mb-3'>

                        {vndrOrgsItemFlsData.length > 0 && vndrOrgsItemFlsData.map((item, index) => (
                          <img key={index} src={`${item.path}`} alt="no-image" title="product-img" className="rounded m-2" height={90} />
                        ))
                        }
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Vendor Organisation</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.voName}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Vendor Organisation Code</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.voCode}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item Name</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.itemPeru}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item Code</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.itemCode}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item Section</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.vibagam}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item Group</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.samuham}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item Category</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.vargam}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Item Sub Category</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.upaVargam}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Status</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.hoda}</label>
                      </div>
                    </div>
                    <div className='row each-row my-3'>
                      <div className='col-2'>
                        <h6 className='heading'>Units</h6>
                      </div>
                      <div className='col-2'>
                        <label>{vndrOrgsItemData.units && vndrOrgsItemData.units.length > 0 && vndrOrgsItemData.units.map((item, i, arr) => {
                          return <span key={i}>{item} {i != (arr.length - 1) ? "," : ""}</span>
                        })}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          {/* Vndr Item Edit Component */}
          {show && <VndrItemsEditComponent data={vndrOrgsItemData} filesData={vndrOrgsItemFlsData} show={show} onClose={onClose} viewApiCall={getVendorItemViewData} handleListApiCall={props.handleListApiCall}/>}
          {/* Vndr Item Units View Component */}
          <VndrItemsUnitsViewComponent unitsData={vndrItemUnitsData} onClose={onClose} viewApiCall={getVendorItemViewData} />
          <div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  )
}

const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => {
  return {
    PostVndrItemView: (id, cb) => dispatch(PostVndrItemView(id, cb)),
  };
};

export default connect(mapStateToProps, mapDistachToProps)(VndrItemsViewComponent);
