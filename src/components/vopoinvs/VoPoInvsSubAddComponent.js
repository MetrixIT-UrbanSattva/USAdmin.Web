/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import React, { useState, useEffect } from 'react';

const VoPoInvsSubAddComponent = (props) => {

  const [data, setdata] = useState(props.orderData);

  useEffect(() => {
    setdata(props.orderData)
  }, [props.orderData])

  const handleChangeValues = (value, idx, e) => {
    let orderData = [...props.orderData];
    if (value == 'voItem') {
      orderData[idx][value] = e.target.value;
      const oneItemData = props.itemsList.find(data => data._id == e.target.value);
      orderData[idx]['itemCode'] = oneItemData.itemCode;
      orderData[idx]['item'] = oneItemData.item;
      orderData[idx]['voiCode'] = oneItemData.voiCode;
      orderData[idx]['vibagam'] = oneItemData.vibagam;
      orderData[idx]['isPackPremium'] = oneItemData.isPackPremium;
      orderData[idx]['samuham'] = oneItemData.samuham;
      orderData[idx]['vargam'] = oneItemData.vargam;
      orderData[idx]['upaVargam'] = oneItemData.upaVargam;
      orderData[idx]['rakam'] = oneItemData.rakam;
      orderData[idx]['maker'] = oneItemData.maker;
      orderData[idx]['make'] = oneItemData.make;
      orderData[idx]['model'] = oneItemData.model
      orderData[idx]['icn'] = oneItemData.icn
      orderData[idx]['itemPeru'] = oneItemData.itemPeru
      orderData[idx]['sku'] = oneItemData.iSkuNum;
      orderData[idx]['catalog'] = oneItemData.icNum;
      orderData[idx]['hsn'] = oneItemData.iHsnNum;
      orderData[idx]['units'] = oneItemData.units;
      setdata(orderData);
      props.errorMessage();
    } else if (value == 'receievedQty') {
      orderData[idx][value] =Number( e.target.value);
      orderData[idx]["totalQty"] =Number( e.target.value)
      setdata(orderData);
      props.displayTotal(orderData)
      props.errorMessage();
    } else if (value == 'damagedQty') {
      orderData[idx][value] = Number(e.target.value);
      orderData[idx]["totalQty"] = Number(e.target.value) + Number(orderData[idx]["receievedQty"])
      setdata(orderData);
      props.displayTotal(orderData)
    } else if (value == 'procureUnitCost') {
      orderData[idx][value] = e.target.value;
      orderData[idx]["totalProcureCost"] = Number(e.target.value) * Number(orderData[idx]["totalQty"])
      orderData[idx]["totalUnitCost"] = Number(e.target.value) + Number(orderData[idx]["gstAmount"])
      const gstData = Number(e.target.value) * (orderData[idx]["gst"] / 100)
      const gstAmount = parseFloat(gstData).toFixed(2) 
      orderData[idx]["gstAmount"] = gstAmount
      orderData[idx]["totalGstAmount"] = gstAmount * Number(orderData[idx]["totalQty"])
      orderData[idx]["netProcureCost"] = orderData[idx]["totalProcureCost"] + orderData[idx]["totalGstAmount"];
      props.displayTotal(orderData)
      setdata(orderData);
    } else if (value == 'gst') {
      orderData[idx][value] = e.target.value;
      const gstData = Number(orderData[idx]["procureUnitCost"]) * (e.target.value / 100)
      const gstAmount = parseFloat(gstData).toFixed(2) 
      orderData[idx]["gstAmount"] = gstAmount
      orderData[idx]["cGstAmount"] = orderData[idx]["gstAmount"] / 2
      orderData[idx]["sGstAmount"] = orderData[idx]["gstAmount"] / 2
      orderData[idx]["totalGstAmount"] = gstAmount * Number(orderData[idx]["totalQty"])
      orderData[idx]["totalCGstAmount"] = orderData[idx]["totalGstAmount"] / 2
      orderData[idx]["totalSGstAmount"] = orderData[idx]["totalGstAmount"] / 2
      orderData[idx]["netProcureCost"] = orderData[idx]["totalGstAmount"] + orderData[idx]["totalProcureCost"]
      orderData[idx]["totalUnitCost"] = Number(orderData[idx]["procureUnitCost"]) + Number(orderData[idx]["gstAmount"])
      props.displayTotal(orderData)
      setdata(orderData);
    } else {
      orderData[idx][value] = e.target.value;
      setdata(orderData);
      props.errorMessage();
    }
  }
  const handleNumerical = (event) => {
    if ((event.charCode >= 32 && event.charCode < 48 && event.charCode !== 40 &&
      event.charCode !== 41 && event.charCode !== 43 && event.charCode !== 45) ||
      (event.charCode > 57 && event.charCode < 127)) {
      event.preventDefault()
    }
  }
  return (

    data && data.length > 0 && data.map((val, idx) => {
      return (
        <div className='row' >
          <div className='col-3'>
            <div >
              <div className='mb-3'>
                <label className='form-label'>Item<span className='text-danger'>*</span></label>
                <select className="form-select" value={val.voItem} onChange={(e) => handleChangeValues('voItem', idx, e)}>
                  <option value=''>Select Item</option>
                  {props.itemsList && props.itemsList.map((data, i) => <option value={data._id}>{data.itemPeru} - {data.units}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className='col-3'>
            <div className="mb-3 error-placeholder">
              <label className="form-label">Sku</label>
              <div className="mb-3 error-placeholder">
                <input type="text" className="form-control" placeholder='Sku Num'value={val.sku} disabled />
              </div>
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Catalog</label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Catalog Num'value={val.catalog} disabled />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>HSN</label>
              <input type='text' className='form-control' name='validation-email' placeholder='HSN Num' value={val.hsn} disabled />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Lot Num <span className='text-danger'>*</span></label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Lot Num'value={val.lot} onChange={(e) => handleChangeValues('lot', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Batch Num <span className='text-danger'>*</span></label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Batch Num'value={val.batch} onChange={(e) => handleChangeValues('batch', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Barcode <span className='text-danger'>*</span></label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Barcode'value={val.barcode} onChange={(e) => handleChangeValues('barcode', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>UPC Num</label>
              <input type='text' className='form-control' name='validation-email'  placeholder='UPC Num'value={val.upc} onChange={(e) => handleChangeValues('upc', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Received Qty<span className='text-danger'>*</span></label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Received Qty'value={val.receievedQty}onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('receievedQty', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Damaged Qty</label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Damaged Qty'value={val.damagedQty} onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('damagedQty', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Total Qty </label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Total Qty'value={val.totalQty} disabled />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Procure Unit Cost <span className='text-danger'>*</span></label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Procure Unit Cost'value={val.procureUnitCost} onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('procureUnitCost', idx, e)} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>GST %</label>
              <select className='form-control' value={val.gst} onChange={(e) => handleChangeValues('gst', idx, e)}>
                <option value=''>Select GST%</option>
                <option value='5'>5%</option>
                <option value='12'>12%</option>
                <option value='18'>18%</option>
                <option value='28'>28%</option>
              </select>
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Gst Unit Amount</label>
              <input type='text' className='form-control' name='validation-email'  placeholder='Gst Unit Amount'value={val.gstAmount} disabled />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Total Procure Cost</label>
              <input type='text' disabled className='form-control' name='validation-email'  placeholder='Total Procure Cost'value={val.totalProcureCost} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Total Gst Amount</label>
              <input type='text' disabled className='form-control' name='validation-email'  placeholder='Total Gst Amount'value={val.totalGstAmount} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Net Procure Cost</label>
              <input disabled type='text' className='form-control' name='validation-email' placeholder='Net Procure Cost' value={val.netProcureCost} />
            </div>
          </div>
          <div className='col-3'>
            <div className='mb-3'>
              <label className='form-label'>Notes</label>
              <textarea type='text' className='form-control' name='validation-email' placeholder='Notes' value={val.notes} onChange={(e) => handleChangeValues('notes', idx, e)} />
            </div>
          </div>
          <div className='col-sm-1'>
            <div className='pt-2 mt-3'>
              {
                idx != 0 && <div><button type='button' className='btn btn-sm btn-danger' onClick={(() => props.deleteItemUnit(val))} ><i className='fa fa-trash' aria-hidden='true'></i></button></div>
              }
            </div>
          </div>
        </div>
      )
    })
  )
}
export default VoPoInvsSubAddComponent