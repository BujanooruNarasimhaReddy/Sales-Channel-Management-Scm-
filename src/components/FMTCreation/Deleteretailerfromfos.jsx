import React, { useEffect, useState } from 'react';
import { getFosUrl } from '../../ConfigLoader';
import MessagePopup from '../common/MessagePopup';

const FRANCHISES_ENDPOINT = '/api/fos-management/remove/franchisees';
const RETAILERS_ENDPOINT = '/api/fos-management/remove/fos/by-franchisee?';
const REMOVE_ENDPOINT = '/api/fos-management/remove/fos/delete';

function Deleteretailerfromfos() {
  const [FOSurl, setFOSurl] = useState('');
  const [franchiseList, setFranchiseList] = useState([]);
  const [selectedFranchise, setSelectedFranchise] = useState('');
  const [retailers, setRetailers] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [loadingFranchise, setLoadingFranchise] = useState(false);
  const [loadingRetailers, setLoadingRetailers] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);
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
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.message || `Request failed with status ${res.status}`);
        }
        const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
        setFranchiseList(list);
      } catch (err) {
        console.error('Error fetching franchises:', err);
        setError(err?.message || `Request failed with status ${err?.status ?? 'unknown'}`);
      } finally {
        setLoadingFranchise(false);
      }
    };

    fetchFranchises();
  }, [FOSurl, ssaId]);

  const getFosLabelFromObj = (item) => {
    for (const key of ['fosName', 'fosCode', 'fosMsisdn', 'ctopupMsisdn', 'msisdn']) {
      if (item?.[key]) {
        return String(item[key]);
      }
    }
    return item?.fosId ? `FOS ${item.fosId}` : '';
  };

  const fetchRetailers = async () => {
    if (!selectedFranchise) {
      setError('Please select a franchise first.');
      return;
    }
    setError('');
    setLoadingRetailers(true);
    setSelectAll(false);
    try {
      const res = await fetch(
        `${FOSurl}${RETAILERS_ENDPOINT}franchiseMsisdn=${selectedFranchise}&ssaId=${ssaId}`
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || `Request failed with status ${res.status}`);
      }
      const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
      const normalized = list.map((item, idx) => ({
        id: item.retailerCode ?? item.dealerId ?? idx,
        dealerId: item.dealerId,
        posCode: item.fosCode || '',
        retailerCode: item.retailerCode || item.dealerCode || '',
        StartDate: item.joiningDate,
        EndDate: item.endDate,
        Mobilenumber: item.mobileNumber,
        fosId: item.fosId,
        fosLabel: item.fosName || getFosLabelFromObj(item),
        selected: false,
      }));
      setRetailers(normalized);
    } catch (err) {
      console.error('Error fetching retailers:', err);
      setError(err?.message || `Request failed with status ${err?.status ?? 'unknown'}`);
      setRetailers([]);
    } finally {
      setLoadingRetailers(false);
    }
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    setRetailers(retailers.map((item) => ({ ...item, selected: newSelectAll })));
  };

  const handleCheckboxChange = (id) => {
    setRetailers(retailers.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ));
  };

  const selectedCount = retailers.filter((r) => r.selected).length;

  const submitDelete = async () => {
    const checked = retailers.filter((r) => r.selected);
    if (checked.length === 0) {
      setAlertPopupType('error');
      setAlertPopupMsg('Select at least one retailer to delete.');
      setShowAlertPopup(true);
      return;
    }

    const fosIds = [
      ...new Set(
        checked
          .map((r) => r.fosId)
          .filter((id) => id !== undefined && id !== null && id !== '')
          .map(Number)
          .filter((id) => Number.isFinite(id))
      ),
    ];

    if (fosIds.length === 0) {
      setAlertPopupType('error');
      setAlertPopupMsg('Selected retailer(s) have no FOS mapping to remove.');
      setShowAlertPopup(true);
      return;
    }
    setSubmitting(true);
    setError('');
    setDeleteSuccess(false);
    try {
      const res = await fetch(`${FOSurl}${REMOVE_ENDPOINT}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fosIds }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || `Request failed with status ${res.status}`);
      }
      setDeleteSuccess(true);
      if (data?.message) {
        setAlertPopupType('success');
        setAlertPopupMsg(data.message);
        setShowAlertPopup(true);
      } else {
        window.location.reload();
      }
    } catch (err) {
      console.error('Error deleting retailers from FOS:', err);
      setAlertPopupType('error');
      setAlertPopupMsg(err?.message || `Request failed with status ${err?.status ?? 'unknown'}`);
      setShowAlertPopup(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClose = () => {
    setShowAlertPopup(false);
    if (deleteSuccess) {
      window.location.reload();
    }
  };

  return (
    <div className="container mt-4">
      <div className="head text-black mb-3">
        <h3>Delete Retailer to the FOS</h3>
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
                setRetailers([]);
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
              onClick={fetchRetailers}
              disabled={loadingRetailers || !selectedFranchise}
            >
              {loadingRetailers ? "Loading..." : "Get Retailers"}
            </button>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {loadingRetailers && (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Fetching retailers...</p>
        </div>
      )}

      {!selectedFranchise && !loadingRetailers && (
        <div className="text-muted small mt-2 mb-2">
          Please select a franchise to load retailers
        </div>
      )}

      {selectedFranchise && !loadingRetailers && retailers.length === 0 && (
        <div className="text-muted small mt-2 mb-2">No retailers to display</div>
      )}

      {selectedCount > 0 && (
        <div className="text-muted small mt-2 mb-2">
          {selectedCount} retailer(s) selected
        </div>
      )}

      {!loadingRetailers && retailers.length > 0 && (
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
                  Delete
                </th>
                <th>POS Code</th>
                <th>Retailer Code</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Mobile Number</th>
                <th>FOS Name</th>
              </tr>
            </thead>
            <tbody>
              {retailers.map((item) => (
                <tr key={item.id}>
                  <td className="text-center">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={() => handleCheckboxChange(item.id)}
                    />
                  </td>
                  <td>{item.posCode || "-"}</td>
                  <td>{item.retailerCode || "-"}</td>
                  <td>{item.StartDate || "-"}</td>
                  <td>{item.EndDate || "-"}</td>
                  <td>{item.Mobilenumber || "-"}</td>
                  <td>{item.fosLabel || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <center>
            <div className="col-md-4 mb-3 mt-3 d-flex align-items-end justify-content-md-end">
              <button
                type="button"
                className="btn text-white"
                style={{ backgroundColor: "#FE7235", minWidth: "120px" }}
                onClick={submitDelete}
                disabled={loadingRetailers || submitting || !selectedFranchise}
              >
                {submitting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </center>
        </div>
      )}

      <MessagePopup
        show={showAlertPopup}
        message={alertPopupMsg}
        type={alertPopupType}
        onClose={handleDeleteClose}
      />
    </div>
  );
}

export default Deleteretailerfromfos;