import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getUserurl, getbaseurlotp, getPlansurl } from '../../ConfigLoader';
import {
  fetchCircles,
  fetchCirclesByZone,
  sendOtp,
  validateOtp,
  deletePlan,
  updateDenomination,
} from '../../services/denominationService';
import OTPModal from './OTPModal';
import SuccessPopup from './SuccessPopup';

const ModifyDenomination = () => {
  const [baseUrls, setBaseUrls] = useState({
    Plansurl: '',
    Userurl: '',
    baseurlotp: '',
  });
  const [apiError, setApiError] = useState('');
  const [errors, setErrors] = useState({});
  const [circles, setCircles] = useState([]);
  const [message, setMessage] = useState('');
  const [otpMessage, setOtpMessage] = useState('');
  const [showOtpPopup, setShowOtpPopup] = useState(false);
  const [showPopup1, setShowPopup1] = useState(false);
  const [showvar, setShowvar] = useState(false);
  const [otp, setOtp] = useState('');
  const [otppop, setOtppop] = useState(false);
  const [topic, setTopic] = useState('');
  const [Denomination, setDenomination] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const timerRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { apiData } = location.state || {};
  const mod = apiData?.data || {};

  const [modata, setModata] = useState(mod);

  const username = localStorage.getItem('username')?.replace(/"/g, '') || '';
  const update_gui_user = username;
  const msisdn = localStorage.getItem('mssdin')?.replace(/"/g, '') || '';
  const hrmsid = localStorage.getItem('hrmsid')?.replace(/"/g, '') || '';
  const zoneid = localStorage.getItem('zoneid')?.replace(/"/g, '') || '';
  const roleId = localStorage.getItem('roleId')?.replace(/"/g, '') || '';

  const maskedNumber = msisdn ? msisdn.slice(-4).padStart(msisdn.length, '*') : '';

  useEffect(() => {
    setModata((prev) => ({ ...prev, updatedBy: update_gui_user }));
  }, [update_gui_user]);

  useEffect(() => {
    let mounted = true;
    const fetchUrls = async () => {
      try {
        const [Plansurl, Userurl, baseurlotp] = await Promise.all([
          getPlansurl(),
          getUserurl(),
          getbaseurlotp(),
        ]);
        if (mounted) {
          setBaseUrls({ Plansurl, Userurl, baseurlotp });
        }
      } catch (error) {
        console.error('Error fetching base URLs:', error);
        setApiError('Failed to load configuration. Please refresh the page.');
      }
    };
    fetchUrls();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!baseUrls.Userurl || !baseUrls.baseurlotp || !hrmsid || !zoneid || !roleId) return;

    const loadCircles = async () => {
      try {
        let data;
        if (roleId === '1') {
          data = await fetchCirclesByZone(baseUrls.baseurlotp, zoneid);
        } else {
          data = await fetchCircles(baseUrls.Userurl, hrmsid);
        }
        setCircles(data || []);
      } catch (error) {
        console.error('Error fetching circles:', error);
        setCircles([]);
        setApiError('Failed to load circles. Please try again.');
      }
    };
    loadCircles();
  }, [baseUrls.Userurl, baseUrls.baseurlotp, hrmsid, zoneid, roleId]);

  useEffect(() => {
    if (!timerActive) return;
    timerRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [timerActive]);

  const handleChange = (event) => {
    const { name, value, type } = event.target;
    let processedValue = value;
    if (type === 'tel') {
      processedValue = value.replace(/[^\d.]/g, '').slice(0, 8);
    }
    setModata((prev) => ({ ...prev, [name]: processedValue.trimStart() }));
    setErrors((prev) => ({
      ...prev,
      [name]: processedValue.trimStart() ? '' : `${name.charAt(0).toUpperCase() + name.slice(1)} is required`,
    }));
  };

  const handleVasDenom = (event) => {
    handleChange(event);
  };

  const handleVarepDenom = (event) => {
    const { name, value } = event.target;
    const processedValue = value.trimStart();
    const varepdenom = Number(processedValue);
    setShowvar(varepdenom === 1);
    setModata((prev) => ({ ...prev, [name]: processedValue }));
    setErrors((prev) => ({
      ...prev,
      [name]: processedValue ? '' : `${name} is required`,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      'rechargePlanName',
      'planType',
      'price',
      'validity',
      'description',
      'faceValue',
      'netValue',
      'cardGroup',
      'circleId',
      'vasDenom',
      'varepDenom',
    ];

    requiredFields.forEach((field) => {
      const val = modata[field];
      if (val === null || val === undefined || String(val).trim() === '') {
        newErrors[field] = `${field.charAt(0).toUpperCase() + field.slice(1)} is required`;
      }
    });

    if (parseInt(modata.varepDenom) === 1) {
      if (!modata.bundleName && modata.bundleName !== 0) {
        newErrors.bundleName = 'BundleName is required';
      }
      if (!modata.bucketId && modata.bucketId !== 0) {
        newErrors.bucketId = 'BucketId is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitChange = (event) => {
    event.preventDefault();
    setMessage('');
    setOtpMessage('');
    setApiError('');

    if (!validateForm()) return;

    setTopic('Modify_Denomination');
    setSeconds(60);
    setTimerActive(true);
    sendOtpWithTopic('Modify_Denomination');
  };

  const sendOtpWithTopic = async (topicVal) => {
    try {
      const data = await sendOtp(baseUrls.baseurlotp, msisdn, topicVal);
      if (data.status === 200) {
        setShowOtpPopup(true);
        setMessage('');
        setOtpMessage('');
      } else {
        setApiError(data.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      setApiError('Failed to send OTP. Please try again.');
    }
  };

  const handleClosePopup = async (otpValue) => {
    if (!otpValue) {
      setMessage('otp is required');
      setOtpMessage('');
      return;
    }
    try {
      const data = await validateOtp(baseUrls.baseurlotp, otpValue, msisdn, topic);
      if (data.status === 200) {
        if (topic === 'Modify_Denomination') {
          await handleModify();
        } else if (topic === 'Denomination_Deletion') {
          await handleDelete();
        }
        setShowOtpPopup(false);
        setShowPopup1(true);
        setOtp('');
        setOtpMessage('');
      } else {
        setOtppop(true);
        setOtpMessage(data.message || 'Invalid OTP');
        setOtp('');
      }
    } catch (error) {
      console.error('Error validating OTP:', error);
      setOtppop(true);
      setOtpMessage('OTP validation failed. Please try again.');
    }
  };

  const handleCancelPopup = () => {
    setMessage('');
    setOtp('');
    setShowOtpPopup(false);
    setOtppop(false);
    setOtpMessage('');
  };

  const handleResendOtp = () => {
    setOtppop(false);
    setSeconds(60);
    setTimerActive(true);
    setOtpMessage('');
    setMessage('');
    sendOtpWithTopic(topic);
  };

  const handleDelete = async () => {
    try {
      const data = await deletePlan(baseUrls.Plansurl, modata.price, modata.circleId, username);
      setDenomination(data.message || 'Plan deleted successfully');
      setShowPopup1(true);
    } catch (error) {
      console.error('Error deleting plan:', error);
      setApiError('Failed to delete plan. Please try again.');
      setShowPopup1(true);
      setDenomination('Failed to delete plan');
    }
  };

  const handleModify = async () => {
    try {
      const data = await updateDenomination(baseUrls.Plansurl, modata);
      setDenomination(data.message || 'Denomination updated successfully');
      setShowPopup1(true);
      setModata({});
    } catch (error) {
      console.error('Error updating denomination:', error);
      setApiError('Failed to update denomination. Please try again.');
      setShowPopup1(true);
      setDenomination('Failed to update denomination');
    }
  };

  const handleDeleteClick = () => {
    setTopic('Denomination_Deletion');
    setSeconds(60);
    setTimerActive(true);
    setMessage('');
    setOtpMessage('');
    sendOtpWithTopic('Denomination_Deletion');
  };

  const handleCancelChange = () => {
    navigate('/ModifyDenominationEdit');
  };

  const handleOkPopup = () => {
    navigate('/ModifyDenominationEdit');
  };

  return (
    <>
      <div className="head mt-3">
        <h3>Modify Denomination</h3>
      </div>
      {apiError && (
        <div className="alert alert-danger m-2" role="alert">
          {apiError}
        </div>
      )}
      <div className="card me-3" style={{ border: '1px solid #fc692a', backgroundColor: 'lightgray' }}>
        <form onSubmit={handleSubmitChange}>
          <div className="row m-2">
            <label className="form-label col-4">
              Recharge Plan Name <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="text"
                placeholder="Enter Recharge Plan Name"
                name="rechargePlanName"
                disabled={showPopup1 || showOtpPopup}
                value={modata.rechargePlanName || ''}
                onChange={handleChange}
              />
              {errors.rechargePlanName && (
                <p style={{ color: '#fc692a' }}>Recharge PlanName is required</p>
              )}
            </label>

            <label className="form-label col-4">
              Plan Type <span style={{ color: '#fc692a' }}>*</span>
              <select
                className="form-select mt-1"
                name="planType"
                value={modata.planType || ''}
                onChange={handleChange}
                disabled
              >
                <option value="">--Select--</option>
                <option value="1">TOPUP</option>
                <option value="2">RECHARGE</option>
              </select>
              {errors.planType && <p style={{ color: '#fc692a' }}>Plan Type is required</p>}
            </label>

            <label className="form-label col-4">
              Amount <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="tel"
                placeholder="Enter Amount"
                name="price"
                disabled
                maxLength={6}
                value={modata.price || ''}
              />
              {errors.price && <p style={{ color: '#fc692a' }}>Amount is required</p>}
            </label>
          </div>

          <div className="row m-2">
            <label className="form-label col-4">
              Validity <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="tel"
                placeholder="Enter Validity"
                name="validity"
                disabled={showPopup1 || showOtpPopup}
                value={modata.validity ?? 0}
                onChange={handleChange}
              />
              {errors.validity && <p style={{ color: '#fc692a' }}>{errors.validity}</p>}
            </label>

            <label className="form-label col-4">
              Description <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="text"
                disabled={showPopup1 || showOtpPopup}
                placeholder="Enter Description"
                name="description"
                value={modata.description || ''}
                onChange={handleChange}
              />
              {errors.description && <p style={{ color: '#fc692a' }}>{errors.description}</p>}
            </label>

            <label className="form-label col-4">
              Face Value <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="tel"
                disabled={showPopup1 || showOtpPopup}
                placeholder="Enter Face Value"
                name="faceValue"
                value={modata.faceValue ?? 0}
                onChange={handleChange}
              />
              {errors.faceValue && <p style={{ color: '#fc692a' }}>Face Value is required</p>}
            </label>
          </div>

          <div className="row m-2">
            <label className="form-label col-4">
              Net Value <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="tel"
                disabled={showPopup1 || showOtpPopup}
                placeholder="Enter Net Value"
                name="netValue"
                value={modata.netValue ?? 0}
                onChange={handleChange}
              />
              {errors.netValue && <p style={{ color: '#fc692a' }}>Net Value is required</p>}
            </label>

            <label className="form-label col-4">
              Card Group <span style={{ color: '#fc692a' }}>*</span>
              <input
                className="form-input"
                type="text"
                placeholder="Enter Card Group"
                disabled={showPopup1 || showOtpPopup}
                value={modata.cardGroup || ''}
                onChange={handleChange}
              />
              {errors.cardGroup && <p style={{ color: '#fc692a' }}>Card Group is required</p>}
            </label>

            <label className="form-label col-4" htmlFor="circleDropdown">
              Circle Name <span style={{ color: '#fc692a' }}>*</span>
              <select
                className="form-select"
                id="circleDropdown"
                onChange={handleChange}
                name="circleId"
                value={modata.circleId || ''}
                disabled
              >
                <option value="">Select Circle</option>
                {circles.map((circle) => (
                  <option key={circle.circleId} value={circle.circleId}>
                    {circle.circleName}
                  </option>
                ))}
              </select>
              {errors.circleId && <p style={{ color: '#fc692a' }}>CircleId is required</p>}
            </label>
          </div>

          <div className="row m-2">
            <label className="form-label col-4">
              Vas Denom <span style={{ color: '#fc692a' }}>*</span>
              <select
                className="form-select"
                required
                disabled={showPopup1 || showOtpPopup}
                value={modata.vasDenom || ''}
                onChange={handleVasDenom}
                name="vasDenom"
              >
                <option value="">-Select Vas Denom-</option>
                <option value="0">NO</option>
                <option value="1">YES</option>
              </select>
              {errors.vasDenom && <p style={{ color: '#fc692a' }}>Vas Denom is required</p>}
            </label>

            <label className="form-label col-4">
              Varep Denom <span style={{ color: '#fc692a' }}>*</span>
              <select
                className="form-select"
                name="varepDenom"
                value={modata.varepDenom || ''}
                required
                disabled={showPopup1 || showOtpPopup}
                onChange={handleVarepDenom}
              >
                <option value="">-Select Varep Denom-</option>
                <option value="0">NO</option>
                <option value="1">YES</option>
              </select>
              {errors.varepDenom && <p style={{ color: '#fc692a' }}>Varep Denom is required</p>}
            </label>

            {showvar && (
              <label className="form-label col-4">
                Bundle Name <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Enter Bundle Name"
                  name="bundleName"
                  disabled={showPopup1 || showOtpPopup}
                  value={modata.bundleName || ''}
                  onChange={handleChange}
                />
                {errors.bundleName && (
                  <p style={{ color: '#fc692a' }}>Bundle Name is required</p>
                )}
              </label>
            )}
          </div>

          {showvar && (
            <div className="row m-2">
              <label className="form-label col-4">
                Bundle Id <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Enter Bundle Id"
                  name="bucketId"
                  disabled={showPopup1 || showOtpPopup}
                  value={modata.bucketId || ''}
                  onChange={handleChange}
                />
                {errors.bucketId && <p style={{ color: '#fc692a' }}>Bundle Id is required</p>}
              </label>

              <label className="form-label col-4">
                varep Group <span style={{ color: '#fc692a' }}>*</span>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Enter Varep Group"
                  name="varepGroup"
                  disabled={showPopup1 || showOtpPopup}
                  value={modata.varepGroup || ''}
                  onChange={handleChange}
                />
              </label>
            </div>
          )}

          <div className="my-2 me-5 col d-flex justify-content-end">
            <button
              style={{ backgroundColor: '#fc692a' }}
              className="buton btn text-white m-3 me-1 ms-0"
              type="submit"
              disabled={showPopup1 || showOtpPopup}
            >
              Submit
            </button>

            <button
              style={{ backgroundColor: '#fc692a' }}
              className="buton btn text-white m-3 me-0 ms-1"
              type="button"
              onClick={handleDeleteClick}
              disabled={showPopup1 || showOtpPopup}
            >
              Delete
            </button>

            <button
              style={{ backgroundColor: '#fc692a' }}
              className="buton btn text-white m-3 me-2 ms-2"
              type="button"
              onClick={handleCancelChange}
              disabled={showPopup1 || showOtpPopup}
            >
              Cancel
            </button>
          </div>
        </form>

        <SuccessPopup
          show={showPopup1}
          message={Denomination}
          onOk={handleOkPopup}
        />

        <OTPModal
          show={showOtpPopup}
          onClose={handleCancelPopup}
          onSubmit={handleClosePopup}
          otp={otp}
          onOtpChange={setOtp}
          message={message}
          otpMessage={otppop ? otpMessage : ''}
          showResend={handleResendOtp}
          timerActive={timerActive}
          seconds={seconds}
          maskedNumber={maskedNumber}
        />
      </div>
    </>
  );
};

export default ModifyDenomination;
