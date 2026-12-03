const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

export const fetchCircles = async (baseUrl, hrmsId) => {
  const response = await fetch(
    `${baseUrl}/ctopup-user-api/getCirclesInfo?hrmsId=${hrmsId}`,
    { method: 'GET', headers: { 'Content-Type': 'application/json' } }
  );
  const data = await handleResponse(response);
  return data.data || [];
};

export const fetchCirclesByZone = async (baseUrl, zoneId) => {
  const response = await fetch(
    `${baseUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`
  );
  const data = await handleResponse(response);
  return data.data || [];
};

export const sendOtp = async (baseUrl, msisdn, topic) => {
  const response = await fetch(`${baseUrl}/masterdata-db-api/sendOtp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ msisdn, operation: '10069', topic }),
  });
  return handleResponse(response);
};

export const validateOtp = async (baseUrl, otp, msisdn, topic) => {
  const response = await fetch(
    `${baseUrl}/masterdata-db-api/validateOtp?otp=${otp}&operation=10069&msisdn=${msisdn}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' } }
  );
  return handleResponse(response);
};

export const deletePlan = async (baseUrl, price, circleId, username) => {
  const response = await fetch(
    `${baseUrl}/ctopup-product-api/deletePlan?price=${price}&circleid=${circleId}&username=${username}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' } }
  );
  return handleResponse(response);
};

export const updateDenomination = async (baseUrl, modata) => {
  const modataCleaned = { ...modata };
  Object.keys(modataCleaned).forEach(key => {
    if (modataCleaned[key] === null) {
      modataCleaned[key] = 0;
    }
  });

  if (parseInt(modataCleaned.varepDenom) === 0) {
    modataCleaned.bundleName = 0;
    modataCleaned.bucketId = 0;
  }

  const response = await fetch(`${baseUrl}/ctopup-product-api/updateDenomination`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(modataCleaned),
  });
  return handleResponse(response);
};
