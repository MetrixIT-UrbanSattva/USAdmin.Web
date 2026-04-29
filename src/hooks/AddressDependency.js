/**
 * Copyright (C) Skill Works IT Team - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT Team <contact@skillworksit.com>, Jan 2023
 */

import apis from '../../config/apis.json';

const handlePincodeData = async (pincode, countryCode) => {
  const subData = {pincode, district: '', districtCode: '', mandals: [], mandal: '', villagesList: [], village: '', errMsg: ''};
  if (countryCode == 'IND' && pincode.length > 5) {
    const url = apis.postPincodesDataAPI + pincode;
    try {
      const response = await fetch(url);
      const resObj = await response.json();
      if (resObj.status == '200') {
        const res = resObj.resData.data;
        const pincodeObj = res[pincode];
        if (pincodeObj && !pincodeObj.length) {
          return {statesList: [pincodeObj], state: pincodeObj.state, stateCode: pincodeObj.stateCode, districtsList: pincodeObj.dists, ...subData};
        } else {
          return {statesList: pincodeObj, state: pincodeObj[0].state, stateCode: pincodeObj[0].stateCode, districtsList: pincodeObj[0].dists, ...subData};
        }
      } else {
        return {statesList: [], state: '', stateCode: '', districtsList: [], ...subData};
      }
    } catch(err) {
      return {statesList: [], state: '', stateCode: '', districtsList: [], ...subData};
    }
  } else {
    return {statesList: [], state: '', stateCode: '', districtsList: [], ...subData};
  }
}

const handleStateData = async (stateCode, statesList) => {
  const subData = {district: '', districtCode: '', mandals: [], mandal: '', villagesList: [], village: '', errMsg: ''};
  if(stateCode) {
    const stateData = await statesList.find(data => data.stateCode == stateCode);
    const state = stateData.state;
    return {state, stateCode, districtsList: stateData.dists, ...subData};
  } else {
    return {state: '', stateCode, districtsList: [], ...subData};
  }
}

const handleDistrictData = async (districtCode, districtsList) => {
  const subData = {mandal: '', villagesList: [], village: '', errMsg: ''};
  if(districtCode) {
    const distData = await districtsList.find(data => data.cityCode == districtCode);
    const district = distData.city;
    return {district, districtCode, mandals: distData.mandals, ...subData};
  } else {
    return {district: '', districtCode, mandals: [], ...subData};
  }
}

const handleMandalData = async (mandal, mandals) => {
  const subData = {mandal, village: '', errMsg: ''};
  if(mandal) {
    const mandalData = await mandals.find(data => data.value == mandal);
    const villagesList = mandalData.areas;
    return {villagesList, ...subData};
  } else {
    return {villagesList: [], ...subData};
  }
}

const handlePincodeExistsData = async(pincode, countryCode, stateCode, district, mandalValue) => {
  const data = await handlePincodeData(pincode, countryCode);
  const statesList = data.statesList;
  const stateData = statesList.find(data => data.stateCode == stateCode);
  const state =  stateData ? stateData && stateData.state :  '';
  const districtsList = stateData ?  stateData.dists : [];
  const districtData = districtsList.find(data => data.city == district);
  const districtCode = districtData ? districtData.cityCode : '';
  const mandals = districtData ? districtData.mandals : [];
  const mandalData = mandals.find(data => data.value == mandalValue);
  const mandal =  mandalData ? mandalData.label : '';
  const villagesList = mandalData ? mandalData.areas : [];
  return {pincode, errMsg: '', statesList, state, districtsList, districtCode, mandals, mandal, villagesList }
}

export {handlePincodeData, handleStateData, handleDistrictData, handleMandalData, handlePincodeExistsData};