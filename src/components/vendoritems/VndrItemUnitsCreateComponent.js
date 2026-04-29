import React, { useState, useEffect } from 'react';

const VendorItemUnitsCreateComponent = (props) => {

  const [data, setdata] = useState(props.itemUnitsData);

  useEffect(() => {
    setdata(props.itemUnitsData)
  }, [props.itemUnitsData])


  const handleChangeValues = (value, idx, e) => {
    let itemUnitsData = [...props.itemUnitsData];
    if(value == 'sellingPrice'){
      itemUnitsData[idx][value] = e.target.value;
      const dscntValue = e.target.value !== '' ? itemUnitsData[idx]["mrp"] - (e.target.value) : '';
      itemUnitsData[idx]["discountAmount"] = dscntValue;
      const discPer = e.target.value !== '' ? (dscntValue / itemUnitsData[idx]["mrp"]) * 100: '';
      const discountPercent = e.target.value !== '' ? parseFloat(discPer).toFixed(2) : ''
      itemUnitsData[idx]["discountPercent"] = discountPercent;
      setdata(itemUnitsData);
      props.errorMessage();
    } else if (value == 'mrp') {
      itemUnitsData[idx][value] = e.target.value;
      const dscntValue = e.target.value !== '' ?  (e.target.value) - itemUnitsData[idx]["sellingPrice"] : '';
      itemUnitsData[idx]["discountAmount"] = dscntValue;
      const discPer = e.target.value !== '' ? (dscntValue / itemUnitsData[idx]["sellingPrice"]) * 100: '';
      const discountPercent = e.target.value !== '' ? parseFloat(discPer).toFixed(2) : ''
      itemUnitsData[idx]["discountPercent"] = discountPercent;
      setdata(itemUnitsData);
    } else {
      itemUnitsData[idx][value] = e.target.value;
      setdata(itemUnitsData);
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
        <div className='row' key={idx}>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Unit <span className='text-danger'>*</span></label>
              <select className='form-control' value={val.unit} onChange={(e) => handleChangeValues('unit', idx, e)}>
                <option value=''>Select Unit</option>
                <option value='g'>g</option>
                <option value='Kg'>Kg</option>
                <option value='l'>L</option>
                <option value='ml'>ml</option>
                <option value='Pcs'>Pcs</option>
              </select>
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Unit Quantity <span className='text-danger'>*</span></label>
              <input type='text' value={val.unitQty} className='form-control' placeholder='Enter Unit Qty' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('unitQty', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Sku Number <span className='text-danger'>*</span></label>
              <input type='text' value={val.iskuNum} className='form-control' placeholder='Enter Sku Number' onChange={(e) => handleChangeValues('iskuNum', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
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
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Min Qty </label>
              <input type='text' value={val.minQty} className='form-control' placeholder='Enter Min Qauntity' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('minQty', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Max Qty </label>
              <input type='text' value={val.maxQty} className='form-control' placeholder='Enter Max Qauntity' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('maxQty', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>MRP <span className='text-danger'>*</span></label>
              <input type='text' value={val.mrp} className='form-control' placeholder='Enter Mrp' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('mrp', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Selling Price <span className='text-danger'>*</span></label>
              <input type='text' value={val.sellingPrice} className='form-control' placeholder='Enter Selling Price' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('sellingPrice', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Discount Amount</label>
              <input type='text' disabled value={val.discountAmount} className='form-control' placeholder='Enter Discount' onKeyPress={handleNumerical}/>
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Discount Percent</label>
              <input type='text' disabled value={val.discountPercent} className='form-control' placeholder='Enter Discount' onKeyPress={handleNumerical} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Customer Status <span className='text-danger'>*</span></label>
              <select className='form-control' value={val.custStatus} onChange={(e) => handleChangeValues('custStatus', idx, e)}>
                <option value=''>Select Status</option>
                <option value='Active'>Active</option>
                <option value='Inactive'>Inactive</option>
              </select>
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Vendor Status</label>
              <select className='form-control' value={val.vndrStatus} onChange={(e) => handleChangeValues('vndrStatus', idx, e)}>
                <option value=''>Select Status</option>
                <option value='Active'>Active</option>
                <option value='Inactive'>Inactive</option>
              </select>
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Volume</label>
              <input type='text' value={val.volume} className='form-control' placeholder='Enter Volume' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('volume', idx, e)} />
            </div>
          </div>
          <div className='col-sm-2'>
            <div className='mb-3'>
              <label className='form-label'>Item Weight</label>
              <input type='text' value={val.itemWeight} className='form-control' placeholder='Enter Weight' onKeyPress={handleNumerical} onChange={(e) => handleChangeValues('itemWeight', idx, e)} />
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
export default VendorItemUnitsCreateComponent