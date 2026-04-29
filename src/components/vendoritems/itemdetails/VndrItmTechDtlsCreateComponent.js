/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react';
import Accordion from 'react-bootstrap/Accordion';

const VndrItmTechDtlsCreateComponent = (props) => {

  const [data, setdata] = useState(props.techData);

  useEffect(() => {
    setdata(props.techData)
  }, [props.techData])

  const handleChange = (e, val, idx) => {
    let techData = [...props.techData];
    techData[idx][val] = e.target.value;
    setdata(techData)
  }
  return (
    <div>
      <Accordion defaultActiveKey='0'>
        <Accordion.Item eventKey='1'>
          <Accordion.Header>TechDetails</Accordion.Header>
          <Accordion.Body>
            {data && data.map((val, idx) => {
              return (
                <div className='row' key={idx}>

                  <div className='col-5'>
                    <div className='mb-3'>
                      <label className='form-label'>Title<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' name='validation-email' placeholder='Title' value={val.label} onChange={(e) => handleChange(e, 'label', idx)} />
                    </div>
                  </div>
                  <div className='col-7'>
                    <div className='mb-3'>
                      <label className='form-label'>Description <span className='text-danger'>*</span></label>
                      <textarea type='text' className='form-control' name='validation-email' placeholder='Description' value={val.value} onChange={(e) => handleChange(e, 'value', idx)} />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='mb-3 col-2'>
                      <label className='form-label'>Seq </label>
                      <input type='text' className='form-control' name='validation-email' placeholder='seq' value={val.seq} onChange={(e) => handleChange(e, 'seq', idx)} />
                    </div>
                  </div>
                  <div className='col-sm-1'>
                    <div className='pt-2 mt-3'>
                      {
                        idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => props.deleteItemUnit(val, 'tech'))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>
                      }
                    </div>
                  </div>
                </div>
              )
            })
            }
            <div className='col-sm-3'>
              <div className='mb-1'>
                <button type='button' className='btn btn-sm btn-primary' onClick={props.addRowForTechData}><i className='fa fa-plus'></i> Add </button>
              </div>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  )
}

export default VndrItmTechDtlsCreateComponent;