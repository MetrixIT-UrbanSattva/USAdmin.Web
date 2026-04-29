/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

const VoDelLocationsComponentModel = (props) => {
  const {statusModal,status,errorMsg,dlObj,isDelete,handleStatusUpdate,handleDelete ,onStatusHide, onDeleteHide} = props;
  const {lType,lName} = dlObj;
  return(
    <>
      <Modal show={statusModal} onClick = {() => onStatusHide()} className='modal-s'>
        <Modal.Header closeButton>
          <Modal.Title>Vendor Delivery Location Status {status == 'Active' ? 'Inactivation' : 'Activation'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Modal.Dialog><h1>Do You Want To Change The Status To: {status == 'Active' ? 'Inactive' : 'Active'} {`[${lType}], [${lName}] `} ? </h1></Modal.Dialog>
        </Modal.Body>
        <Modal.Footer>
          <p className='text-danger'>{errorMsg}</p>
          <Button variant='primary' onClick={() => handleStatusUpdate(status == 'Active' ? 'Inactive' : 'Active', dlObj)}>Yes</Button>
          <Button variant='secondary'  onClick = {() => onStatusHide()}> Close</Button>
        </Modal.Footer>
      </Modal>
      <Modal show={isDelete}  onClick = {() => onDeleteHide()}   className='modal-s'>
        <Modal.Header closeButton>
          <Modal.Title>vendor Delivery Location List Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Modal.Dialog><h1>Are you want sure to isDelete  {`[${lType}], [${lName}] `}?</h1></Modal.Dialog>
        </Modal.Body>
        <Modal.Footer>
          <p className='text-danger'>{errorMsg}</p>
          <Button variant='primary' onClick={() => handleDelete(dlObj)}>
            Yes
          </Button>
          <Button variant='secondary' onClick = {() => onDeleteHide()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}
export default VoDelLocationsComponentModel