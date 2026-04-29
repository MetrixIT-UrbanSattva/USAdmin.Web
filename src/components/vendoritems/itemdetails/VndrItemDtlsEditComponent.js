/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux';
import Accordion from 'react-bootstrap/Accordion';
import Button from 'react-bootstrap/Button';

import { PostVoItemDetailsEdit } from '../../../actions/vendorItems/ItemDetailsActions'

function VndrItemDtlsEditComponent(props) {
  const [viewDetails, setViewDetails] = useState({})
  const [aboutData, setAboutData] = useState([])
  const [techData, setTechData] = useState([])
  const [pointData, setPointData] = useState([])
  const [errorMsg, setErrorMsg] = useState([])

  useEffect(() => {
    const viewDetails = props.VoItemDetailsReducer.voItemDetailsList;
    setViewDetails(viewDetails)
    const aboutData = viewDetails.about;
    setAboutData(aboutData)
    const techData = viewDetails.techDtls;
    setTechData(techData)
    const pointData = viewDetails.points;
    setPointData(pointData)
  }, [props.VoItemDetailsReducer])

  const handleChangeAbout = (e, val, idx) => {

    let aboutDataHandle = [...aboutData];
    aboutDataHandle[idx][val] = e.target.value;
    setAboutData(aboutDataHandle)
  }

  const handleChangeTech = (e, val, idx) => {
    let techDataHandle = [...techData];
    techDataHandle[idx][val] = e.target.value;
    setTechData(techDataHandle)
  }

  const handleChangePoints = (e, val, idx) => {
    let pointDataHandle = [...pointData];
    pointDataHandle[idx][val] = e.target.value;
    setPointData(pointDataHandle)
  }
  const addRowForAboutData = (e) => {
    const data = { index: Math.random(), type: '', seq: aboutData.length + 1, title: '', desc: '' };
    const arrayData = [...aboutData, data];
    setAboutData(arrayData)
  }
  const addRowForTechData = (e) => {
    const tData = { index: Math.random(), type: '', seq: techData.length + 1, label: '', value: ''};
    const arrayData = [...techData, tData];
    setTechData(arrayData)
  }
  const addRowPointsData = (e) => {
    const pData = { index: Math.random(), type: '', seq: pointData.length + 1, point: ''  };
    const arrayData = [...pointData, pData];
    setPointData(arrayData)
  }
  const deleteItemUnit = (val, type) => {
    if (type == 'title') {
      const data = aboutData.filter(r => r !== val);
      setAboutData(data)
    } else if (type == 'tech') {
      const techDataDelete = techData.filter(r => r !== val);
      setTechData(techDataDelete)
    } else {
      const pointDataDelete = pointData.filter(r => r !== val);
      setPointData(pointDataDelete)
    }
  }

  const handleSubmit = () => {
    handleAboutDataValdn(aboutData, 0, abtRes => {
      if (abtRes == 'Success') {
        handleTechDataValdn(techData, 0, techRes => {
          if (techRes == 'Success') {
            handlePointDataValdn(pointData, 0, ptRes => {
              if (ptRes == 'Success') {
                const reqBody = {
                  id: viewDetails._id,
                  aboutItem: aboutData,
                  techDetails: techData,
                  itemPoints: pointData,
                };
                props.PostVoItemDetailsEdit(reqBody, (resObj) => {
                  if (resObj && resObj.status == '200') {
                    props.onClose();
                  } else {
                    alert('Edit failed')
                  }
                })
              }
            });
          }
        })
      }
    });
  }
  const handleAboutDataValdn = (itemAboutData, i, callback) => {
    const data = itemAboutData;
    if (i < data.length) {
      if (!data[i].desc) {
        setErrorMsg('About Description is required')
        callback('Failed');
      } else {
        handleAboutDataValdn(itemAboutData, i + 1, callback);
      }
    } else {
      callback('Success');
    }
  }
  const handleTechDataValdn = (itemTechData, j, callback) => {
    const techdata = itemTechData;
    if (j < techdata.length) {
      if (!techdata[j].label) {
        setErrorMsg('Technical Title is required')
        callback('Failed');
      } else if (!techdata[j].value) {
        setErrorMsg('Technical Description is required')
        callback('Failed');
      } else {
        handleTechDataValdn(itemTechData, j + 1, callback);
      }
    } else {
      callback('Success');
    }
  }
  const handlePointDataValdn = (itemPointData, k, callback) => {
    const pointdata = itemPointData;
    if (k < pointdata.length) {
      if (!pointdata[k].point) {
        setErrorMsg('Point is required')
        callback('Failed');
      } else {
        handlePointDataValdn(itemPointData, k + 1, callback);
      }
    } else {
      callback('Success');
    }
  }

  return (
    <div>
      <div className='col-12 mb-3'>
        <label>Vendor Organisation Name</label> : {viewDetails.voName}<br />
        <label>Vendor Organisation Code</label> : {viewDetails.voCode}<br />
      </div>
      <Accordion defaultActiveKey='1'>
        <Accordion.Item eventKey='1'>
          <Accordion.Header>About</Accordion.Header>
          <Accordion.Body>
            {aboutData.length > 0 && aboutData.map((val, idx) => {
              return (
                <div className='row' key={idx}>
                  <div className='col-4'>
                    <div >
                      <div className='mb-3'>
                        <label className='form-label'>Title</label>
                        <input type='text' className='form-control' name='validation-email' placeholder='Title' value={val.title} onChange={(e) => handleChangeAbout(e, 'title', idx)} />
                      </div>
                    </div>
                  </div>
                  <div className='col-6'>
                    <div className='mb-3'>
                      <label className='form-label'>Description <span className='text-danger'>*</span></label>
                      <textarea type='text' className='form-control' name='validation-email' placeholder='Description' value={val.desc} onChange={(e) => handleChangeAbout(e, 'desc', idx)} />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='mb-3 col-2'>
                      <label className='form-label'>Seq </label>
                      <input type='text' className='form-control' name='validation-email' placeholder='seq' value={val.seq} onChange={(e) => handleChangeAbout(e, 'seq', idx)} />
                    </div>
                  </div>
                  <div className='col-sm-1'>
                    <div className='pt-2 mt-3'>
                      {
                        idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => deleteItemUnit(val, 'title'))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>
                      }
                    </div>
                  </div>
                </div>
              )
            })
            }
            <div className='col-sm-3'>
              <div className='mb-1'>
                <button type='button' className='btn btn-sm btn-primary' onClick={() => addRowForAboutData()} ><i className='fa fa-plus'></i> Add </button>
              </div>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      <Accordion defaultActiveKey='0'>
        <Accordion.Item eventKey='1'>
          <Accordion.Header>TechDetails</Accordion.Header>
          <Accordion.Body>
            {techData.length > 0 && techData.map((val, idx) => {
              return (
                <div className='row' key={idx}>

                  <div className='col-5'>
                    <div className='mb-3'>
                      <label className='form-label'>Title<span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' name='validation-email' placeholder='Title' value={val.label} onChange={(e) => handleChangeTech(e, 'label', idx)} />
                    </div>
                  </div>
                  <div className='col-7'>
                    <div className='mb-3'>
                      <label className='form-label'>Description <span className='text-danger'>*</span></label>
                      <textarea type='text' className='form-control' name='validation-email' placeholder='Description' value={val.value} onChange={(e) => handleChangeTech(e, 'value', idx)} />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='mb-3 col-2'>
                      <label className='form-label'>Seq </label>
                      <input type='text' className='form-control' name='validation-email' placeholder='seq' value={val.seq} onChange={(e) => handleChangeTech(e, 'seq', idx)} />
                    </div>
                  </div>
                  <div className='col-sm-1'>
                    <div className='pt-2 mt-3'>
                      {
                        idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => deleteItemUnit(val, 'tech'))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>
                      }
                    </div>
                  </div>
                </div>
              )
            })
            }
            <div className='col-sm-3'>
              <div className='mb-1'>
                <button type='button' className='btn btn-sm btn-primary' onClick={() => addRowForTechData()}><i className='fa fa-plus'></i> Add </button>
              </div>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      <Accordion defaultActiveKey='0'>
        <Accordion.Item eventKey='1'>
          <Accordion.Header>Points</Accordion.Header>
          <Accordion.Body>
            {pointData.length > 0  && pointData.map((val, idx) => {
              return (
                <div className='row' key={idx}>
                  <div className='col-4'>
                    <div className='mb-3'>
                      <label className='form-label'>Points <span className='text-danger'>*</span></label>
                      <input type='text' className='form-control' name='validation-email' placeholder='Point' value={val.point} onChange={(e) => handleChangePoints(e, 'point', idx)} />
                    </div>
                  </div>
                  <div className='row'>
                    <div className='mb-3 col-2'>
                      <label className='form-label'>Seq </label>
                      <input type='text' className='form-control' name='validation-email' placeholder='seq' value={val.seq} onChange={(e) => handleChangePoints(e, 'seq', idx)} />
                    </div>
                  </div>
                  <div className='col-sm-1'>
                    <div className='pt-2 mt-3'>
                      {
                        idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => deleteItemUnit(val, ''))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>
                      }
                    </div>
                  </div>
                </div>
              )
            })
            }
            <div className='col-sm-3'>
              <div className='mb-1'>
                <button type='button' className='btn btn-sm btn-primary' onClick={() => addRowPointsData()}><i className='fa fa-plus'></i> Add </button>
              </div>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      <p className='text-danger'>{errorMsg}</p>
      <div className='text-end'>
        <Button className="mt-3 btn btn-success" variant="success" onClick={handleSubmit} >
          Update
        </Button>
      </div>
    </div>
  )
}

const mapStateToProps = (state) => ({
  VoItemDetailsReducer: state.VoItemDetailsReducer
});
const mapDistachToProps = (dispatch) => ({
  PostVoItemDetailsEdit: (body, cb) => dispatch(PostVoItemDetailsEdit(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VndrItemDtlsEditComponent);
