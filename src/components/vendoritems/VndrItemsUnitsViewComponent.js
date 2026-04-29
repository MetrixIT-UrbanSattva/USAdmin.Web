/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useEffect, useState } from 'react';
import Accordion from 'react-bootstrap/Accordion';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';

import VndrItemsUnitEditComponent from './VndrItemsUnitEditComponent';
import { PutVndrItemUnitDelete, PutVndrItemUnitStatusUpdate } from '../../actions/vendorItems/VendorItemsActions';
import VndrItemDtlsViewComponent from './itemdetails/VndrItemDtlsViewComponent';
import VndrItemDtlsCreateComponent from './itemdetails/VndrItemDtlsCreateComponent';
import VndrItemDtlsEditComponent from './itemdetails/VndrItemDtlsEditComponent';

const VndrItemsUnitsViewComponent = (props) => {
  const [show, setShow] = useState(false);
  const [unitData, setUnitData] = useState({});
  const [delModal, setDelModal] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [viewshow, setViewShow] = useState(false);
  const [create, setCreate] = useState(false);
  const [edit, setEdit] = useState(false);

  useEffect(() => {
  }, [props.unitsData]);

  const handleUnitEdit = (item) => {
    setShow(true);
    setUnitData(item);
  }
  const handleClose = () => {
    setShow(false);
    setUnitData({});
  }
  const handleChangeStatus = (item) => {
    if (item.custHoda == 'Active') {
      setUnitData(item);
      setStatusModal(true);
    } else {
      setUnitData(item);
      handleUpdateStatus('Active')
    }
  }
  const handleUpdateStatus = (status) => {
    const reqBody = { id: unitData._id, status }
    props.PutVndrItemUnitStatusUpdate(reqBody, (resObj) => {
      if (resObj.status == '200') {
        setStatusModal(false);
        props.viewApiCall();
      } else {
        alert('Status Update Failed')
      }
    });
  }
  const handleDelete = (item) => {
    setDelModal(true);
    setUnitData(item);
  }
  const handleDeleteUnit = () => {
    if (props.unitsData.length > 1) {
      props.PutVndrItemUnitDelete(unitData._id, (resObj) => {
        if (resObj.status == '200') {
          props.viewApiCall();
          setDelModal(false);
        } else {
          alert('delFailed')
        }
      })
    } else {
      alert('delete Failed atleast One Unit is required')
    }
  }

  const handleUnitView = (item) => {
    setViewShow(true);
    setUnitData(item)
  }
  const handleUnitCreate = (item) => {
    setCreate(true);
    setUnitData(item)
  }
  const createModelClose = () => {
    setCreate(false);
    setUnitData({});
  }
  const onClose = () => {
    setViewShow(false);
    setEdit(false)
  }
  return (
    <div>
      <Accordion defaultActiveKey='0'>
        <Accordion.Item eventKey='1'>
          <Accordion.Header>Item Unit Details</Accordion.Header>
          <Accordion.Body>
            <div className='table-rasponsive'>
              <table className='table'>
                <thead>
                  <tr>
                    <th scope='col'>Units</th>
                    <th scope='col'>Sku Number</th>
                    <th scope='col'>MRP</th>
                    <th scope='col'>Selling Price</th>
                    <th scope='col'>Customer Sales</th>
                    <th scope='col'>GST %</th>
                    <th scope='col'>B2B Sales</th>
                    <th scope='col'>Min Qty</th>
                    <th scope='col'>Max Qty</th>
                    <th scope='col'>Volume</th>
                    <th scope='col'>Item Weight</th>
                    <th scope='col'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {props.unitsData.length > 0 ? props.unitsData.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td>{item.uQty + item.unit}</td>
                        <td>{item.iSkuNum}</td>
                        <td>{item.iMrp}</td>
                        <td>{item.isPrice}</td>
                        <td>{item.custHoda}</td>
                        <td>{item.iGst}</td>
                        <td>{item.voHoda}</td>
                        <td>{item.minQty}</td>
                        <td>{item.maxQty}</td>
                        <td>{item.volume}</td>
                        <td>{item.itWeight}</td>
                        <td className='table-action'>
                          <button className='btn btn-sm success m-1'
                            style={item.custHoda === 'Active' ? { background: '	#EE4B2B', color: '#fff', } : { background: '#83c374', color: '#fff', }}
                            onClick={() => handleChangeStatus(item)}>{item.custHoda === 'Active' ? 'Inactivate' : 'Activate'}
                          </button>
                          <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-edit' onClick={() => handleUnitEdit(item)}></i></a>
                          <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-eye' onClick={() => handleUnitView(item)}></i></a>
                          <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-plus' onClick={() => handleUnitCreate(item)}></i></a>
                          <a><i className='fa fa-trash' onClick={() => handleDelete(item)}></i></a>
                        </td>
                      </tr>
                    )
                  }
                  ) : <p className='mx-5 my-3'>No Data Found</p>}
                </tbody>
              </table>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      {/* Delete Modal */}
      <Modal show={delModal} onHide={() => { setDelModal(false), setUnitData({}) }} className='modal'>
        <Modal.Header closeButton>
          <Modal.Title>Unit Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <b>{unitData.iSkuNum}</b> ?
        </Modal.Body>
        <Modal.Footer>
          <Button variant='primary' onClick={() => { setDelModal(false), setUnitData({}) }}>
            No
          </Button>
          <Button variant='danger' onClick={handleDeleteUnit}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
      {/* Vndr Item Unit Edit Component */}
      {show && <VndrItemsUnitEditComponent show={show} data={unitData} totalUnitsData={props.unitsData} close={handleClose} viewApiCall={props.viewApiCall} />}

      {/* Status Modal */}
      <Modal show={statusModal} onHide={() => { setStatusModal(false) }} className='modal'>
        <Modal.Header closeButton>
          <Modal.Title>Unit Status Update</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to Inactivate  <b>{unitData.iSkuNum}</b> ?
        </Modal.Body>
        <Modal.Footer>
          <Button variant='primary' onClick={() => { setStatusModal(false) }}>
            No
          </Button>
          <Button variant='danger' onClick={() => handleUpdateStatus('Inactive')}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
      <div>
        {viewshow &&
          <Modal show={viewshow} onHide={() => setViewShow(false)} className='modal-xl'>
            <Modal.Header >
              <Modal.Title>Item Details View
                <div>
                  <a className='me-2' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-edit' onClick={() => setEdit(true)}></i></a>
                  <a className='me-2 float' data-bs-toggle='modal' data-bs-target='#defaultModalPrimary'><i className='fa fa-close' onClick={() => onClose()}></i></a>
                </div>
              </Modal.Title>
            </Modal.Header>
            {viewshow &&
              <Modal.Body>
                {edit ? <VndrItemDtlsEditComponent id={unitData._id} onClose={onClose}  /> : <VndrItemDtlsViewComponent id={unitData._id} disabled={edit ? true : false} />}
              </Modal.Body>
            }
            <Modal.Footer>
              <Button variant='secondary' onClick={() => setViewShow(false)}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        }
      </div>
      <div>
        <Modal show={create} onHide={() => setCreate(false)} className='modal-xl'>
          <Modal.Header closeButton>
            <Modal.Title>Item Details Create</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <VndrItemDtlsCreateComponent data={unitData} onClose={createModelClose} />
          </Modal.Body>
          <Modal.Footer>
            <Button variant='secondary' onClick={() => setCreate(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  )
}

const mapStateToProps = () => ({});
const mapDistachToProps = (dispatch) => {
  return {
    PutVndrItemUnitDelete: (id, cb) => dispatch(PutVndrItemUnitDelete(id, cb)),
    PutVndrItemUnitStatusUpdate: (body, cb) => dispatch(PutVndrItemUnitStatusUpdate(body, cb)),
  };
};

export default connect(mapStateToProps, mapDistachToProps)(VndrItemsUnitsViewComponent);
