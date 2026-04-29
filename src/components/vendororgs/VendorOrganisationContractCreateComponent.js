/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from "react";
import { connect } from 'react-redux';
import localForage from '../../hooks/localForage';
import items from '../../../config/data/Items.json'
import { PostVendorOrganisationCreate } from '../../actions/vendororgs/VendorOrganisationAction';


const VendorOrganisationContractCreateComponent = (props) => {
  const vndrOrgDts = props.reqBody;
  const [contrast, setContrast] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    async function fetchData() {
      const cObj = await localForage.getItem('ContractDetails');
      const cDetails = cObj.value ? cObj.value : []
      setContrast(cDetails)
    }
    fetchData();
  }, []);

  const addTableRows = (i, e) => {
    if (contrast.length > i) {
      rowValidation(contrast, i, 'add');
    } else {
      const rowsInput = { category: '', subCategories: [], subCategory: '', volume: '', notes: '' }
      setContrast([...contrast, rowsInput])
    }
  }
  const deleteTableRows = (index) => {
    const rows = [...contrast];
    rows.splice(index, 1);
    setContrast(rows);
  }
  const handleCategoryChange = (index, evnt) => {
    const subCategories = items[evnt.target.value];
    const { name, value } = evnt.target;
    const rowsInput = [...contrast];
    rowsInput[index][name] = value;
    rowsInput[index]['subCategories'] = subCategories;
    setContrast(rowsInput);
    setErr('');
  }
  const handleChange = (index, evnt) => {
    const { name, value } = evnt.target;
    const rowsInput = [...contrast];
    rowsInput[index][name] = value;
    setContrast(rowsInput);
    setErr('');

  }

  const onChangePrv = async () => {
    props.onChangeTrue(true);
    await localForage.setItem('ContractDetails', contrast);
  }

  const onSubmit = async (i) => {
    if (contrast.length == 0) {
      setErr('Atleast add One Category');
    } else if (contrast.length > i) {
      rowValidation(contrast, i, 'sub');
    } else {
      const reqBody = { contrast, ...vndrOrgDts };
      props.PostVendorOrganisationCreate(reqBody, async resObj => {
        if (resObj.status == '200') {
          props.onChangeList({ activePage: 1, pageLimit: 1, searchString: '' })
          props.onChangeshow(false);
          await localForage.removeItem('vendorOrganation');
          await localForage.removeItem('ContractDetails');
        } else {
          setErr(resObj.message)
        }
      })
    }
  }
  const rowValidation = (data, i, cb, ) => {
    if (i < data.length) {
      let item = data[i];
      if (!item.category.trim()) {
        setErr('Category is required');
      } else if (!item.subCategory.trim()) {
        setErr('Sub Category is required');
      } else {
        setErr('');
        cb == 'add' ? addTableRows(i + 1) : onSubmit(i + 1)
      }
    } else {
      cb == 'add' ? addTableRows(i + 1) : onSubmit(i + 1)
    }
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-sm-8">
          <table className="table">
            <thead>
              <tr>
                <th>Category <span className="text-danger">*</span></th>
                <th>Sub Category <span className="text-danger">*</span></th>
                <th>Volume</th>
                <th>Notes</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {contrast.map((data, index) => {
                const { category, subCategories, subCategory, itemType, volume, notes } = data;
                return (
                  <tr key={index}>
                    <td><select className="form-control" value={category} onChange={(evnt) => handleCategoryChange(index, evnt)} name="category">
                      <option value=''>Select</option>
                      <option value='Oils' >Oils</option>
                      <option value='Pulses'>Pulses</option>
                      <option value='Spices'>Spices</option>
                      <option value='Cereals'>Cereals</option>
                      <option value='Flours' >Flours</option>
                      <option value='Millets'>Millets</option>
                      <option value='Dry fruits'>Dry fruits</option>
                      <option value='Rice'>Rice</option>
                      <option value='Other'>Other</option>
                    </select>
                    </td>
                    <td><select className="form-control" value={subCategory} onChange={(evnt) => handleChange(index, evnt)} name="subCategory">
                      <option value='' >Select</option>
                      {subCategories && subCategories.map((itm, index) => <option key={index} value={itm.label}>{itm.value}</option>)}
                    </select> </td>
                    <td> <select className="form-control" value={volume} onChange={(evnt) => (handleChange(index, evnt))} name="volume">
                      <option value='High'>High</option>
                      <option value='Medium'>Medium</option>
                      <option value='Low'>Low</option>
                    </select>
                    </td>
                    <td><input type="text" value={notes} onChange={(evnt) => (handleChange(index, evnt))} name="notes" className="form-control" /> </td>
                    <td><button className="btn btn-outline-danger" onClick={(e) => { deleteTableRows(index), e.preventDefault(e) }}>x</button></td>
                  </tr>
                )
              })}
            </tbody>
            <button className="btn btn-outline-success" onClick={(e) => { addTableRows(0), e.preventDefault(e) }} >Add Row</button>
          </table>
        </div>
      </div>
      <div className="col-sm-8">
        <div class="mb-9 text-center">
          <p class="text-danger">{err}</p>
          <button class="btn btn-pill btn-danger" onClick={onChangePrv}>Previous</button>
          <button class="btn btn-pill btn-success" onClick={(e) => { onSubmit(contrast.length - 1), e.preventDefault(e) }}>Submit</button>
        </div>
      </div>
    </div>
  )
}
const mapStateToProps = (state) => ({});

const mapDistachToProps = (dispatch) => ({
  PostVendorOrganisationCreate: (body, cb) => dispatch(PostVendorOrganisationCreate(body, cb)),
});
export default connect(mapStateToProps, mapDistachToProps)(VendorOrganisationContractCreateComponent);