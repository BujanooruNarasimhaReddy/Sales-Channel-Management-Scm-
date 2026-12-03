import React, { useEffect, useState } from 'react';
import { getFosUrl } from '../../ConfigLoader';
import MessagePopup from '../common/MessagePopup';

const FRANCHISES_ENDPOINT = '/api/fos-management/add/retailers/by-ssa';

function AssignRettofos() {
  const [FOSurl, setFOSurl] = useState('');
  const [franchiseList, setFranchiseList] = useState([]);
  const [selectedFranchise, setSelectedFranchise] = useState('');
  const [dealers, setDealers] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [loadingFranchise, setLoadingFranchise] = useState(false);
  const [loadingDealers, setLoadingDealers] = useState(false);
  const [fosList, setFosList] = useState([]);
  const [loadingFos, setLoadingFos] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [alertPopupMsg, setAlertPopupMsg] = useState('');
  const [alertPopupType, setAlertPopupType] = useState('success');
  const [error, setError] = useState('');

  const ssaId = localStorage.getItem('ssaId')?.replace(/"/g, '') || '';

  useEffect(() => {
    const load = async () => {
      try {
        const url = await getFosUrl();
        setFOSurl(url);
      } catch (err) {
        console.error('Error fetching FOS URL:', err);
        setError('Failed to load FOS service configuration.');
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (!FOSurl) return;

    const fetchFranchises = async () => {
      setLoadingFranchise(true);
      setError('');
      try {
        const res = await fetch(`${FOSurl}${FRANCHISES_ENDPOINT}?ssaId=${ssaId}`);
        const data = await res.json();
        const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
        setFranchiseList(list);
      } catch (err) {
        console.error('Error fetching franchises:', err);
        setError('Something went wrong while loading franchises.');
      } finally {
        setLoadingFranchise(false);
      }
    };

    fetchFranchises();
  }, [FOSurl, ssaId]);

  const fetchUnassignedDealers = async () => {
    if (!selectedFranchise) {
      setError('Please select a franchise first.');
      return;
    }
    setError('');
    setLoadingDealers(true);
    setSelectAll(false);
    try {
      const res = await fetch(
        `${FOSurl}/api/fos-management/add/dealers/unassigned?msisdn=${selectedFranchise}`
      );
      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      const normalized = list.map((item, idx) => ({
        id: item.dealerId ?? idx,
        dealerId: item.dealerId,
        dealerCode: item.dealerCode || '',
        dealerName: item.dealerName || '',
        retailerCode: item.retailerCode || item.dealerCode || '',
        posCode: item.posCode || '',
        shopkeeperName: item.shopkeeperName || item.dealerName || '',
        ctopupMsisdn: item.ctopupMsisdn || '',
        dealerAddress: item.dealerAddress || '',
        houseNumber: item.houseNumber || '',
        panId: item.panId || '',
        fosId: item.fosId,
        selected: false,
        selectedFos: '',
      }));
      setDealers(normalized);
    } catch (err) {
      console.error('Error fetching unassigned dealers:', err);
      setError('Something went wrong while loading dealers.');
      setDealers([]);
    } finally {
      setLoadingDealers(false);
    }

    setLoadingFos(true);
    try {
      const res = await fetch(
        `${FOSurl}/api/fos-management/add/fos/by-franchise?franchiseMsisdn=${selectedFranchise}`
      );
      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      setFosList(list);
    } catch (err) {
      console.error('Error fetching FOS list:', err);
      setFosList([]);
    } finally {
      setLoadingFos(false);
    }
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    setDealers(dealers.map((item) => ({ ...item, selected: newSelectAll })));
  };

  const handleCheckboxChange = (id) => {
    setDealers(dealers.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const getFosValue = (item) => {
    for (const key of ['fosId', 'fosCode', 'ctopupMsisdn', 'ctopupNumber', 'fosMsisdn', 'msisdn']) {
      const value = item?.[key];
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        return String(value);
      }
    }
    return '';
  };

  const getFosLabel = (item) => {
    for (const key of ['fosName', 'fosCode', 'fosMsisdn', 'ctopupMsisdn', 'msisdn']) {
      const value = item?.[key];
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        return String(value);
      }
    }
    return getFosValue(item);
  };

  const handleFosChange = (id, value) => {
    setDealers(dealers.map((item) =>
      item.id === id ? { ...item, selectedFos: value } : item
    ));
  };

  const selectedCount = dealers.filter((r) => r.selected).length;

  const submitAssignments = async () => {
    const checked = dealers.filter((r) => r.selected);
    if (checked.length === 0) {
      setAlertPopupType('error');
      setAlertPopupMsg('Select at least one retailer to assign.');
      setShowAlertPopup(true);
      return;
    }

    const missingFos = checked.find((r) => !r.selectedFos);
    if (missingFos) {
      setAlertPopupType('error');
      setAlertPopupMsg(`Please select a FOS for ${missingFos.dealerName || missingFos.dealerCode || 'the retailer'} before assigning.`);
      setShowAlertPopup(true);
      return;
    }

    const assignments = checked.map((r) => ({
      retailerCode: r.retailerCode,
      dealerId: r.dealerId,
      posCode: r.posCode,
      shopkeeperName: r.shopkeeperName,
      ssaId: Number(ssaId),
      dealerCode: r.dealerCode,
      fosId: Number(r.selectedFos),
    }));

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${FOSurl}/api/fos-management/add/retailers/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignments }),
      });
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      setAlertPopupType('success');
      setAlertPopupMsg('Retailer(s) assigned to FOS successfully.');
      setShowAlertPopup(true);
    } catch (err) {
      console.error('Error assigning retailers to FOS:', err);
      setAlertPopupType('error');
      setAlertPopupMsg('Something went wrong while assigning retailers.');
      setShowAlertPopup(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAssignClose = () => {
    setShowAlertPopup(false);
    if (alertPopupType === 'success') {
      fetchUnassignedDealers();
      setSelectAll(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>Assign Retailer to FOS</h3>
      </div>

      <div
        className="card p-4"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <div className="row mb-3 align-items-end">
          <div className="col-md-4 mb-3">
            <label className="form-label fw-bold">
              Franchise
              <span style={{ color: "#FE7235" }}> *</span>
            </label>
            <select
              className="form-select"
              value={selectedFranchise}
              onChange={(e) => {
                setSelectedFranchise(e.target.value);
                setDealers([]);
                setFosList([]);
              }}
              disabled={loadingFranchise}
            >
              <option value="">Select Franchise</option>
              {loadingFranchise ? (
                <option disabled>Loading franchises...</option>
              ) : franchiseList.length > 0 ? (
                franchiseList.map((item, idx) => (
                  <option key={idx} value={item.franchiseMsisdn ?? item.msisdn}>
                    {item.franchiseName ?? item.name} - {item.franchiseMsisdn ?? item.msisdn}
                  </option>
                ))
              ) : (
                <option disabled>No Franchise</option>
              )}
            </select>
          </div>


          <div className="col-md-4 mb-3 d-flex align-items-end justify-content-md-end">
            <button
              type="button"
              className="btn text-white"
              style={{ backgroundColor: "#FE7235", minWidth: "120px" }}
              onClick={fetchUnassignedDealers}
              disabled={loadingDealers || !selectedFranchise}
            >
              {loadingDealers ? "Loading..." : "Get Dealers"}
            </button>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {loadingDealers && (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Fetching dealers...</p>
        </div>
      )}

      {!selectedFranchise && !loadingDealers && (
        <div className="text-muted small mt-2 mb-2">
          Please select a franchise to load dealers
        </div>
      )}

      {selectedFranchise && !loadingDealers && dealers.length === 0 && (
        <div className="text-muted small mt-2 mb-2">No dealers to display</div>
      )}

      {selectedCount > 0 && (
        <div className="text-muted small mt-2 mb-2">
          {selectedCount} retailer(s) selected
        </div>
      )}

      {!loadingDealers && dealers.length > 0 && (
        <div className="table-responsive rounded-3 border bg-white">
          <table className="table table-striped table-hover align-middle mb-0">
            <thead className="table-light text-uppercase font-monospace small">
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                  />{' '}
                  Assign
                </th>
                <th>Dealer ID</th>
                <th>Dealer Code</th>
                <th>Dealer Name</th>
                <th>CTOPUP MSISDN</th>
                <th>Address</th>
                <th>House No</th>
                <th>PAN</th>
                <th>Assigned TO</th>
              </tr>
            </thead>
            <tbody>
              {dealers.map((item) => (
                <tr key={item.id}>
                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => handleCheckboxChange(item.id)}
                    />
                  </td>
                  <td>{item.dealerId ?? "-"}</td>
                  <td>{item.dealerCode || "-"}</td>
                  <td>{item.dealerName || "-"}</td>
                  <td>{item.ctopupMsisdn || "-"}</td>
                  <td>{item.dealerAddress || "-"}</td>
                  <td>{item.houseNumber || "-"}</td>
                  <td>{item.panId || "-"}</td>
                   <td>
                    <select
                      className="form-select form-select-sm"
                      value={item.selectedFos}
                      onChange={(e) => handleFosChange(item.id, e.target.value)}
                    >
                      <option value="">Select FOS</option>
                      {loadingFos ? (
                        <option disabled>Loading FOS...</option>
                      ) : fosList.length > 0 ? (
                        fosList.map((fos, idx) => (
                          <option key={idx} value={getFosValue(fos)}>
                            {getFosLabel(fos)}
                          </option>
                        ))
                      ) : (
                        <option disabled>No FOS available</option>
                      )}
                    </select>
                  </td>
                 </tr>
              ))}
            </tbody>
          
          
          </table>  <center>
   <div className="col-md-4 mb-3 mt-3 d-flex align-items-end justify-content-md-end">
            <button
              type="button"
              className="btn text-white"
              style={{ backgroundColor: "#FE7235", minWidth: "120px" }}
              onClick={submitAssignments}
              disabled={loadingDealers || submitting || !selectedFranchise}
            >
              {submitting ? "Assigning..." : "Assign to"}
            </button>
          </div>
            </center>

        </div>
      )}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={handleAssignClose}
      />
    </div>
  );
}

export default AssignRettofos;