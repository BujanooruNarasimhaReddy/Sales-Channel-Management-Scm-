import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserPlus,
  faCloudArrowDown,
  faFileExport,
  faMagnifyingGlass,
  faUser,
  faShieldHalved,
  faMapLocationDot,
  faIdCard,
  faIdBadge,
  faKey,
  faEye,
  faEyeSlash,
  faFileUpload,
  faFileDownload,
  faCloudUpload,
  faCircleCheck,
  faPenToSquare
} from '@fortawesome/free-solid-svg-icons';
import './Dishti.css';

// Dynamic Geography Fallbacks (Populated dynamically from ClickHouse DB reports.dim_geography)
const ZONES = ['SOUTH', 'NORTH', 'EAST', 'WEST'];
const CIRCLES_BY_ZONE = {};
const SSAS_BY_CIRCLE = {};

/* ── Shared presentational helpers (visual only) ─────────────────────────── */
const SectionHeader = ({ icon, title }) => (
  <div className="drishti-fig-section">
    <div className="drishti-fig-section-head">
      <span className="drishti-fig-section-icon">
        <FontAwesomeIcon icon={icon} />
      </span>
      <h2 className="drishti-fig-section-title">{title}</h2>
    </div>
  </div>
);

const FullScreenLoader = ({ message }) => (
  <div className="drishti-loader-overlay" role="status" aria-live="polite">
    <div className="drishti-loader-card">
      <div className="drishti-loader-stage">
        <span className="drishti-loader-halo" />
        <span className="drishti-loader-ring outer" />
        <span className="drishti-loader-ring inner" />
        <span className="drishti-loader-core" />
      </div>
      <div className="drishti-loader-text">{message}</div>
      <div className="drishti-loader-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  </div>
);

const DrishtiUserManagement = () => {
  const [activeTab, setActiveTab] = useState(0);

  // Form State - Create User
  const [createForm, setCreateForm] = useState({
    username: '',
    hrmsId: '',
    deviceId: '',
    email: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    user_level: 'pan_india_user',
    zone: '',
    circle: '',
    ssa: '',
    enabled: true
  });

  // Search & Edit State
  const [searchUsername, setSearchUsername] = useState('');
  const [searching, setSearching] = useState(false);
  const [editForm, setEditForm] = useState(null);

  // Dynamic Geography State (from ClickHouse DB)
  const [zonesList, setZonesList] = useState([]);
  const [circlesByZoneMap, setCirclesByZoneMap] = useState({});
  const [ssasByCircleMap, setSsasByCircleMap] = useState({});

  // Bulk Import State
  const [importFile, setImportFile] = useState(null);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState(null);

  // User Export State
  const [exportScope, setExportScope] = useState('pan_india');
  const [exportZone, setExportZone] = useState('');
  const [exportCircle, setExportCircle] = useState('');
  const [exportSsa, setExportSsa] = useState('');
  const [exporting, setExporting] = useState(false);

  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loaderMessage, setLoaderMessage] = useState('');
  const [alert, setAlert] = useState({ open: false, type: 'info', message: '' });

  const showAlert = (message, type = 'info') => {
    setAlert({ open: true, type, message });
  };

  const handleCloseAlert = () => {
    setAlert((prev) => ({ ...prev, open: false }));
  };

  useEffect(() => {
    setSearchUsername('');
    setEditForm(null);
    setCreateForm({
      username: '',
      hrmsId: '',
      deviceId: '',
      email: '',
      firstName: '',
      lastName: '',
      password: '',
      confirmPassword: '',
      user_level: 'pan_india_user',
      zone: '',
      circle: '',
      ssa: '',
      enabled: true
    });
    fetchGeographyData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchGeographyData = async () => {
    try {
      const response = await fetch(`${getApiBaseUrl()}/api/v1/auth/admin/geography`);
      const resData = await response.json();
      const geo = resData.data || resData.user || resData;
      if (response.ok && geo) {
        if (geo.zones && geo.zones.length > 0) setZonesList(geo.zones);
        if (geo.circlesByZone) setCirclesByZoneMap(geo.circlesByZone);
        if (geo.ssasByCircle) setSsasByCircleMap(geo.ssasByCircle);
      }
    } catch (err) {
      console.warn('Using fallback geography mapping:', err);
    }
  };

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);

    // Reset Import State
    setImportResult(null);
    setImportFile(null);

    // Reset Export State
    setExportScope('pan_india');
    setExportZone('');
    setExportCircle('');
    setExportSsa('');

    // Reset Search & Edit State
    setSearchUsername('');
    setEditForm(null);

    // Reset Create User Form State
    setCreateForm({
      username: '',
      hrmsId: '',
      deviceId: '',
      email: '',
      firstName: '',
      lastName: '',
      password: '',
      confirmPassword: '',
      user_level: 'pan_india_user',
      zone: '',
      circle: '',
      ssa: '',
      enabled: true
    });

    // Clear Alerts
    setAlert((prev) => ({ ...prev, open: false }));
  };

  const handleDownloadSampleTemplate = async (format = 'csv') => {
    setExporting(true);
    setLoaderMessage('Preparing sample import template file...');
    try {
      const url = `${getApiBaseUrl()}/api/v1/auth/admin/download-sample-template?format=${format}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to download template (HTTP ${response.status})`);
      }
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `sample_user_import.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      showAlert('Sample template downloaded successfully!', 'success');
    } catch (err) {
      showAlert(`Template download error: ${err.message}`, 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleBulkImportSubmit = async (e) => {
    e.preventDefault();
    if (!importFile) {
      showAlert('Please select a CSV, XLSX, or TXT file to import.', 'warning');
      return;
    }

    setImporting(true);
    setLoaderMessage('Processing bulk user import, setting active accounts & sending SMS notifications...');
    setImportResult(null);

    try {
      const formData = new FormData();
      formData.append('file', importFile);

      const response = await fetch(`${getApiBaseUrl()}/api/v1/auth/admin/bulk-import-users`, {
        method: 'POST',
        body: formData
      });

      const resData = await response.json();
      if (response.ok && resData.status === 'SUCCESS') {
        setImportResult(resData);
        showAlert(`Bulk import complete! ${resData.successCount} users created successfully (${resData.failedCount} failed).`, 'success');
        setImportFile(null);
      } else {
        showAlert(resData.message || 'Failed to complete bulk import.', 'error');
      }
    } catch (err) {
      showAlert(`Bulk import error: ${err.message}`, 'error');
    } finally {
      setImporting(false);
    }
  };

  const handleExportUsersSubmit = async (format = 'csv') => {
    let targetValue = '';
    if (exportScope === 'zone') targetValue = exportZone;
    else if (exportScope === 'circle') targetValue = exportCircle;
    else if (exportScope === 'ssa') targetValue = exportSsa;

    setExporting(true);
    setLoaderMessage(`Exporting user records for scope '${exportScope}' (${format.toUpperCase()})...`);

    try {
      let url = `${getApiBaseUrl()}/api/v1/auth/admin/export-users?scope=${exportScope}&format=${format}`;
      if (targetValue) {
        url += `&value=${encodeURIComponent(targetValue)}`;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Export request failed with status ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      const filename = `drishti_users_export_${exportScope}_${targetValue || 'all'}.${format}`;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      showAlert(`Export complete! File downloaded: ${filename}`, 'success');

      // Auto-refresh / reset export selection parameters back to default
      setExportScope('pan_india');
      setExportZone('');
      setExportCircle('');
      setExportSsa('');
    } catch (err) {
      showAlert(`Export error: ${err.message}`, 'error');
    } finally {
      setExporting(false);
    }
  };

  // Base API URL resolver (points directly to BSNL Drishti Spring Boot User Management REST endpoint)
  const getApiBaseUrl = () => {
    if (window.USER_SERVICE_URL) return window.USER_SERVICE_URL;
    if (window.BASE_URL) return window.BASE_URL;
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://localhost:5050';
    }
    return 'http://bsnl-drishti-user-service.fabric-dr.svc.cluster.local:5050';
  };

  const formatBackendMessage = (msg) => {
    if (!msg) return '';
    let str = String(msg);

    if (str.includes('allowed_ssa')) {
      return str.replace(/Keycloak error:.*$/gi, 'Invalid SSA name provided or SSA not found in selected Circle.');
    }
    if (str.includes('allowed_circle')) {
      return str.replace(/Keycloak error:.*$/gi, 'Invalid Circle name provided or Circle not found in selected Zone.');
    }
    if (str.includes('allowed_zone')) {
      return str.replace(/Keycloak error:.*$/gi, 'Invalid Zone name provided.');
    }
    if (str.includes('User exists') || str.includes('already exists') || str.includes('409 Conflict')) {
      return str.replace(/Keycloak error:.*$/gi, 'User with this mobile number already exists.');
    }
    if (str.includes('email')) {
      return str.replace(/Keycloak error:.*$/gi, 'Invalid email format or duplicate email address.');
    }
    if (str.includes('hrms_id')) {
      return str.replace(/Keycloak error:.*$/gi, 'Invalid HRMS ID provided.');
    }

    return str.replace(/400 Bad Request:\s*"\{.*?\}"/gi, 'Invalid user details provided')
              .replace(/409 Conflict:\s*"\{.*?\}"/gi, 'User already exists')
              .replace(/Keycloak error:\s*/gi, '')
              .replace(/Keycloak/gi, 'Drishti');
  };

  const getPasswordFeedback = (pwd) => {
    if (!pwd) {
      return {
        isComplete: false,
        message: 'Min 8 chars with >=1 uppercase, >=1 number & >=1 special symbol',
        color: '#64748b'
      };
    }

    const missing = [];
    if (pwd.length < 8) missing.push('8+ chars');
    if (!/[A-Z]/.test(pwd)) missing.push('1 uppercase letter (A-Z)');
    if (!/\d/.test(pwd)) missing.push('1 number (0-9)');
    // eslint-disable-next-line no-useless-escape -- requires escaped brackets inside char class
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) missing.push('1 special symbol (!@#$)');

    if (missing.length === 0) {
      return {
        isComplete: true,
        message: '✓ Strong password complexity met',
        color: '#16a34a'
      };
    }

    return {
      isComplete: false,
      message: `⚠️ Missing: ${missing.join(', ')}`,
      color: '#d9531e'
    };
  };

  const validatePasswordComplexity = (pwd) => {
    const feedback = getPasswordFeedback(pwd);
    if (!feedback.isComplete) {
      return feedback.message.replace('⚠️ ', '');
    }
    return null;
  };

  // --- Handlers for Create Form ---
  const handleCreateChange = (field, value) => {
    setCreateForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'user_level') {
        if (value === 'pan_india_user') {
          updated.zone = '';
          updated.circle = '';
          updated.ssa = '';
        } else if (value === 'zone_level_user') {
          updated.circle = '';
          updated.ssa = '';
        } else if (value === 'circle_level_user') {
          updated.ssa = '';
        }
      }
      if (field === 'zone') {
        updated.circle = '';
        updated.ssa = '';
      }
      if (field === 'circle') {
        updated.ssa = '';
      }
      return updated;
    });
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!createForm.username.trim() || !createForm.hrmsId.trim() || !createForm.firstName.trim() || !createForm.email.trim() || !createForm.password) {
      showAlert('Mobile Number, HRMS ID, First Name, Email Address, and Password are required fields.', 'error');
      return;
    }

    // Password complexity check
    const pwdError = validatePasswordComplexity(createForm.password);
    if (pwdError) {
      showAlert(pwdError, 'error');
      return;
    }

    if (createForm.password !== createForm.confirmPassword) {
      showAlert('Password and Confirm Password do not match.', 'error');
      return;
    }

    setLoaderMessage('Creating user in Drishti...');
    setLoading(true);
    try {
      const response = await fetch(`${getApiBaseUrl()}/api/v1/auth/admin/create-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: createForm.username.trim(),
          hrms_id: createForm.hrmsId.trim(),
          device_id: createForm.deviceId.trim(),
          email: createForm.email.trim(),
          firstName: createForm.firstName.trim(),
          lastName: createForm.lastName.trim(),
          password: createForm.password,
          user_level: createForm.user_level,
          zone: createForm.zone,
          circle: createForm.circle,
          ssa: createForm.ssa,
          enabled: createForm.enabled
        })
      });

      const resData = await response.json();
      if (response.ok && resData.status === 'SUCCESS') {
        showAlert(`User '${createForm.username}' created successfully in Drishti!`, 'success');
        setCreateForm({
          username: '',
          hrmsId: '',
          deviceId: '',
          email: '',
          firstName: '',
          lastName: '',
          password: '',
          confirmPassword: '',
          user_level: 'pan_india_user',
          zone: '',
          circle: '',
          ssa: '',
          enabled: true
        });
      } else {
        showAlert(formatBackendMessage(resData.message) || 'Failed to create user in Drishti.', 'error');
      }
    } catch (err) {
      showAlert(`Network/Server error: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // --- Handlers for Search & Edit ---
  const handleSearchUser = async (e) => {
    if (e) e.preventDefault();
    if (!searchUsername.trim()) {
      showAlert('Please enter a Mobile Number / Username to search.', 'warning');
      return;
    }

    setLoaderMessage('Searching user in Drishti...');
    setSearching(true);
    setEditForm(null);
    try {
      const response = await fetch(`${getApiBaseUrl()}/api/v1/auth/admin/get-user?username=${encodeURIComponent(searchUsername.trim())}`);
      const resData = await response.json();

      if (response.ok && resData.status === 'SUCCESS' && resData.user) {
        const u = resData.user;
        setEditForm({
          username: u.username || '',
          hrmsId: u.hrms_id || u.hrmsId || '',
          deviceId: u.device_id || u.deviceId || '',
          email: u.email || '',
          firstName: u.firstName || '',
          lastName: u.lastName || '',
          user_level: u.user_level || 'pan_india_user',
          zone: u.zone || '',
          circle: u.circle || '',
          ssa: u.ssa || '',
          enabled: u.enabled !== false,
          newPassword: ''
        });
        showAlert(`Loaded Drishti user details for ${u.username}`, 'info');
      } else {
        showAlert(formatBackendMessage(resData.message) || `User '${searchUsername}' not found in Drishti.`, 'error');
      }
    } catch (err) {
      showAlert(`Error fetching user: ${err.message}`, 'error');
    } finally {
      setSearching(false);
    }
  };

  const handleEditChange = (field, value) => {
    setEditForm((prev) => {
      if (!prev) return null;
      const updated = { ...prev, [field]: value };
      if (field === 'user_level') {
        if (value === 'pan_india_user') {
          updated.zone = '';
          updated.circle = '';
          updated.ssa = '';
        } else if (value === 'zone_level_user') {
          updated.circle = '';
          updated.ssa = '';
        } else if (value === 'circle_level_user') {
          updated.ssa = '';
        }
      }
      if (field === 'zone') {
        updated.circle = '';
        updated.ssa = '';
      }
      if (field === 'circle') {
        updated.ssa = '';
      }
      return updated;
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editForm || !editForm.username) return;

    // Validate Reset Password complexity if user provided a new password
    if (editForm.newPassword) {
      const pwdError = validatePasswordComplexity(editForm.newPassword);
      if (pwdError) {
        showAlert(pwdError, 'error');
        return;
      }
    }

    setLoaderMessage('Saving changes to Drishti...');
    setLoading(true);
    try {
      const response = await fetch(`${getApiBaseUrl()}/api/v1/auth/admin/update-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: editForm.username,
          hrms_id: editForm.hrmsId.trim(),
          device_id: editForm.deviceId.trim(),
          email: editForm.email.trim(),
          firstName: editForm.firstName.trim(),
          lastName: editForm.lastName.trim(),
          user_level: editForm.user_level,
          zone: editForm.zone,
          circle: editForm.circle,
          ssa: editForm.ssa,
          enabled: editForm.enabled,
          password: editForm.newPassword || undefined
        })
      });

      const resData = await response.json();
      if (response.ok && resData.status === 'SUCCESS') {
        showAlert(`User '${editForm.username}' updated successfully!`, 'success');
        setEditForm((prev) => ({ ...prev, newPassword: '' }));
      } else {
        showAlert(formatBackendMessage(resData.message) || 'Failed to update user in Drishti.', 'error');
      }
    } catch (err) {
      showAlert(`Network/Server error: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const getCircles = (zone) => {
    if (!zone) return [];
    if (circlesByZoneMap[zone]) return circlesByZoneMap[zone];
    const key = Object.keys(circlesByZoneMap).find(k => k.toLowerCase() === zone.toLowerCase());
    if (key && circlesByZoneMap[key]) return circlesByZoneMap[key];
    return CIRCLES_BY_ZONE[zone] || [];
  };

  const getSsas = (circle) => {
    if (!circle) return [];
    if (ssasByCircleMap[circle]) return ssasByCircleMap[circle];
    const key = Object.keys(ssasByCircleMap).find(k => k.toLowerCase() === circle.toLowerCase());
    if (key && ssasByCircleMap[key]) return ssasByCircleMap[key];
    return SSAS_BY_CIRCLE[circle] || [];
  };

  // --- Reusable small field blocks ---
  const headerButton = (tabIndex, icon, label) => (
    <button
      type="button"
      className={`drishti-fig-btn ${activeTab === tabIndex ? 'drishti-fig-btn-primary active' : 'drishti-fig-btn-ghost'}`}
      onClick={() => handleTabChange(tabIndex)}
    >
      <FontAwesomeIcon icon={icon} />
      <span>{label}</span>
    </button>
  );

  const accessLevelOptions = (
    <>
      <option value="pan_india_user">Pan-India (Unrestricted)</option>
      <option value="zone_level_user">Zone Level User</option>
      <option value="circle_level_user">Circle Level User</option>
      <option value="ssa_level_user">SSA Level User</option>
    </>
  );

  const zoneOptions = (selectedZone, onChange) => (
    <select
      className="form-select"
      value={selectedZone}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Select Zone</option>
      {(zonesList.length > 0 ? zonesList : ZONES).map((z) => (
        <option key={z} value={z}>
          {z}
        </option>
      ))}
    </select>
  );

  return (
    <div className="drishti-root drishti-fig-root">
      {(loading || searching || importing || exporting) && <FullScreenLoader message={loaderMessage} />}

      {/* Figma Top Navigation Header */}
      <div className="drishti-fig-header">
        <h1 className="drishti-fig-title">
          BSNL Drishti <span className="orange">User Management</span>
        </h1>
        <div className="drishti-fig-header-actions">
          {headerButton(0, faUserPlus, 'Create User')}
          {headerButton(1, faCloudArrowDown, 'Bulk Import')}
          {headerButton(2, faFileExport, 'Export Users')}
          {headerButton(3, faMagnifyingGlass, 'Search & Edit')}
        </div>
      </div>

      {/* Toast Notification */}
      {alert.open && (
        <div className={`drishti-fig-toast ${alert.type}`}>
          <span>{alert.message}</span>
          <button className="close" onClick={handleCloseAlert} aria-label="close">
            &times;
          </button>
        </div>
      )}

      <div className="drishti-fig-main">
        {/* TAB 0: CREATE DRISHTI USER */}
        {activeTab === 0 && (
          <div className="drishti-fig-card animate-card-in">
            <form onSubmit={handleCreateSubmit} autoComplete="off">
              {/* SECTION 1: BASIC IDENTIFIERS */}
              <SectionHeader icon={faUser} title="Basic Identifiers & Personal Information" />
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="drishti-fig-label">Mobile Number / Username <span className="req">*</span></label>
                  <div className="position-relative has-icon">
                    <span className="drishti-fig-input-group-icon">
                      <FontAwesomeIcon icon={faIdCard} />
                    </span>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="e.g. 9493171812"
                      value={createForm.username}
                      onChange={(e) => handleCreateChange('username', e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <label className="drishti-fig-label">HRMS ID <span className="req">*</span></label>
                  <div className="position-relative has-icon">
                    <span className="drishti-fig-input-group-icon">
                      <FontAwesomeIcon icon={faIdBadge} />
                    </span>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="e.g. 10023456"
                      value={createForm.hrmsId}
                      onChange={(e) => handleCreateChange('hrmsId', e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <label className="drishti-fig-label">First Name <span className="req">*</span></label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="First Name"
                    value={createForm.firstName}
                    onChange={(e) => handleCreateChange('firstName', e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label className="drishti-fig-label">Last Name</label>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Last Name"
                    value={createForm.lastName}
                    onChange={(e) => handleCreateChange('lastName', e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label className="drishti-fig-label">Email Address <span className="req">*</span></label>
                  <input
                    className="form-control"
                    type="email"
                    placeholder="user@bsnl.co.in"
                    value={createForm.email}
                    onChange={(e) => handleCreateChange('email', e.target.value)}
                  />
                </div>
              </div>

              {/* SECTION 2: SECURITY CREDENTIALS */}
              <div className="drishti-fig-section has-divider">
                <div className="drishti-fig-section-head">
                  <span className="drishti-fig-section-icon">
                    <FontAwesomeIcon icon={faShieldHalved} />
                  </span>
                  <h2 className="drishti-fig-section-title">Security Credentials</h2>
                </div>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="drishti-fig-label">User Password <span className="req">*</span></label>
                    <div className="position-relative has-icon has-eye">
                      <span className="drishti-fig-input-group-icon">
                        <FontAwesomeIcon icon={faKey} />
                      </span>
                      <input
                        className="form-control"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="e.g. Bsnl@1234"
                        value={createForm.password}
                        onChange={(e) => handleCreateChange('password', e.target.value)}
                      />
                      <button
                        type="button"
                        className="drishti-fig-eye"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Toggle password visibility"
                      >
                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                      </button>
                    </div>
                    <div className="drishti-fig-helper" style={{ color: getPasswordFeedback(createForm.password).color }}>
                      {getPasswordFeedback(createForm.password).message}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="drishti-fig-label">Confirm Password <span className="req">*</span></label>
                    <div className="position-relative has-icon has-eye">
                      <span className="drishti-fig-input-group-icon">
                        <FontAwesomeIcon icon={faKey} />
                      </span>
                      <input
                        className={`form-control ${createForm.confirmPassword && createForm.password !== createForm.confirmPassword ? 'is-invalid' : ''}`}
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={createForm.confirmPassword}
                        onChange={(e) => handleCreateChange('confirmPassword', e.target.value)}
                      />
                      <button
                        type="button"
                        className="drishti-fig-eye"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label="Toggle confirm password visibility"
                      >
                        <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                      </button>
                    </div>
                    {createForm.confirmPassword && createForm.password !== createForm.confirmPassword && (
                      <div className="drishti-fig-helper" style={{ color: '#dc2626' }}>
                        Passwords do not match
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 3: GEOGRAPHIC RLS SCOPE */}
              <div className="drishti-fig-section has-divider">
                <div className="drishti-fig-section-head">
                  <span className="drishti-fig-section-icon">
                    <FontAwesomeIcon icon={faMapLocationDot} />
                  </span>
                  <h2 className="drishti-fig-section-title">Geographic Row-Level Security (RLS) Scope</h2>
                </div>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="drishti-fig-label">User Access Level <span className="req">*</span></label>
                    <select
                      className="form-select"
                      value={createForm.user_level}
                      onChange={(e) => handleCreateChange('user_level', e.target.value)}
                    >
                      {accessLevelOptions}
                    </select>
                  </div>
                  {createForm.user_level !== 'pan_india_user' && (
                    <div className="col-md-4">
                      <label className="drishti-fig-label">Allowed Zone</label>
                      {zoneOptions(createForm.zone, (v) => handleCreateChange('zone', v))}
                    </div>
                  )}
                  {createForm.user_level !== 'pan_india_user' && createForm.user_level !== 'zone_level_user' && (
                    <div className="col-md-4">
                      <label className="drishti-fig-label">Allowed Circle</label>
                      <select
                        className="form-select"
                        value={createForm.circle}
                        onChange={(e) => handleCreateChange('circle', e.target.value)}
                      >
                        <option value="">Select Circle</option>
                        {getCircles(createForm.zone).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  {createForm.user_level === 'ssa_level_user' && (
                    <div className="col-md-4">
                      <label className="drishti-fig-label">Allowed SSA</label>
                      <select
                        className="form-select"
                        value={createForm.ssa}
                        onChange={(e) => handleCreateChange('ssa', e.target.value)}
                      >
                        <option value="">Select SSA</option>
                        {getSsas(createForm.circle).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>

              {/* SECTION 4: ACTIONS & SUBMIT */}
              <div className="drishti-fig-footer">
                <div className="d-flex align-items-center gap-2">
                  <label className="drishti-fig-toggle">
                    <input
                      type="checkbox"
                      checked={createForm.enabled}
                      onChange={(e) => handleCreateChange('enabled', e.target.checked)}
                    />
                    <span className="track" />
                  </label>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1f2937' }}>
                    Account Active / Enabled
                  </span>
                </div>
                <button type="submit" className="drishti-fig-submit" disabled={loading}>
                  {loading ? (
                    'Creating Drishti User...'
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faUserPlus} />
                      <span>Create User</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 1: BULK IMPORT USERS */}
        {activeTab === 1 && (
          <div className="drishti-fig-card animate-card-in">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
              <SectionHeader icon={faCloudUpload} title="Bulk User Import (CSV, XLSX, TXT)" />
              <div className="d-flex gap-2 flex-wrap">
                <button type="button" className="drishti-fig-outline-btn" onClick={() => handleDownloadSampleTemplate('csv')}>
                  <FontAwesomeIcon icon={faFileDownload} />
                  <span>Download Sample Template (CSV)</span>
                </button>
                <button type="button" className="drishti-fig-outline-btn" onClick={() => handleDownloadSampleTemplate('xlsx')}>
                  <FontAwesomeIcon icon={faFileDownload} />
                  <span>Download Sample Template (Excel)</span>
                </button>
              </div>
            </div>

            <div
              className="p-3 mb-3 rounded-3"
              style={{ background: '#e0f2fe', border: '1px solid #bae6fd', color: '#0c4a6e', fontSize: '0.85rem' }}
            >
              <strong>Bulk Import Info:</strong> All imported users are set to <strong>Active (Enabled)</strong> by default.
              Strong passwords are auto-generated and sent via <strong>SMS</strong> to each mobile user.
            </div>

            <form onSubmit={handleBulkImportSubmit}>
              <label className="drishti-fig-dropzone d-block">
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls,.txt"
                  hidden
                  onChange={(e) => setImportFile(e.target.files[0] || null)}
                />
                <div className="mb-2" style={{ color: '#f97316', fontSize: '2rem' }}>
                  <FontAwesomeIcon icon={faFileUpload} />
                </div>
                <div style={{ fontWeight: 700, color: '#0f172a' }}>
                  {importFile ? importFile.name : 'Click to select CSV, XLSX, or TXT file'}
                </div>
                <div className="mt-1" style={{ color: '#64748b', fontSize: '0.85rem' }}>
                  {importFile ? `${(importFile.size / 1024).toFixed(1)} KB` : 'Supports CSV, Excel (.xlsx), or TXT format'}
                </div>
              </label>

              <div className="d-flex justify-content-end mt-3">
                <button
                  type="submit"
                  className="drishti-fig-btn drishti-fig-btn-primary"
                  disabled={!importFile || importing}
                >
                  {importing ? (
                    'Importing Users...'
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faCloudUpload} />
                      <span>Upload & Import Users</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {importResult && (
              <div className="drishti-fig-import-badge">
                <FontAwesomeIcon icon={faCircleCheck} /> Import Summary: {importResult.successCount} Created,{' '}
                {importResult.failedCount} Failed
                {importResult.errors && importResult.errors.length > 0 && (
                  importResult.errors.map((err, idx) => (
                    <span className="err" key={idx}>
                      • {err}
                    </span>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: EXPORT REGISTERED USERS */}
        {activeTab === 2 && (
          <div className="drishti-fig-card animate-card-in">
            <SectionHeader icon={faFileExport} title="Export Registered Users (CSV / Excel)" />
            <div className="row g-3 align-items-end">
              <div className="col-md-4">
                <label className="drishti-fig-label">Export Filter Scope</label>
                <select
                  className="form-select"
                  value={exportScope}
                  onChange={(e) => {
                    setExportScope(e.target.value);
                    setExportZone('');
                    setExportCircle('');
                    setExportSsa('');
                  }}
                >
                  <option value="pan_india">Pan-India (All Users)</option>
                  <option value="zone">Zone Level Users</option>
                  <option value="circle">Circle Level Users</option>
                  <option value="ssa">SSA Level Users</option>
                </select>
              </div>

              {exportScope === 'zone' && (
                <div className="col-md-4">
                  <label className="drishti-fig-label">Select Zone</label>
                  {zoneOptions(exportZone, setExportZone)}
                </div>
              )}

              {exportScope === 'circle' && (
                <>
                  <div className="col-md-4">
                    <label className="drishti-fig-label">Select Zone</label>
                    {zoneOptions(exportZone, (v) => {
                      setExportZone(v);
                      setExportCircle('');
                    })}
                  </div>
                  <div className="col-md-4">
                    <label className="drishti-fig-label">Select Circle</label>
                    <select
                      className="form-select"
                      disabled={!exportZone}
                      value={exportCircle}
                      onChange={(e) => setExportCircle(e.target.value)}
                    >
                      <option value="">Select Circle</option>
                      {getCircles(exportZone).map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {exportScope === 'ssa' && (
                <>
                  <div className="col-md-4">
                    <label className="drishti-fig-label">Select Zone</label>
                    {zoneOptions(exportZone, (v) => {
                      setExportZone(v);
                      setExportCircle('');
                      setExportSsa('');
                    })}
                  </div>
                  <div className="col-md-4">
                    <label className="drishti-fig-label">Select Circle</label>
                    <select
                      className="form-select"
                      disabled={!exportZone}
                      value={exportCircle}
                      onChange={(e) => {
                        setExportCircle(e.target.value);
                        setExportSsa('');
                      }}
                    >
                      <option value="">Select Circle</option>
                      {getCircles(exportZone).map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="drishti-fig-label">Select SSA</label>
                    <select
                      className="form-select"
                      disabled={!exportCircle}
                      value={exportSsa}
                      onChange={(e) => setExportSsa(e.target.value)}
                    >
                      <option value="">Select SSA</option>
                      {getSsas(exportCircle).map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div className="col-12 d-flex gap-2 flex-wrap mt-1">
                <button type="button" className="drishti-fig-btn drishti-fig-btn-primary" onClick={() => handleExportUsersSubmit('csv')}>
                  <FontAwesomeIcon icon={faFileDownload} />
                  <span>Export Users (CSV)</span>
                </button>
                <button type="button" className="drishti-fig-outline-btn" onClick={() => handleExportUsersSubmit('xlsx')}>
                  <FontAwesomeIcon icon={faFileDownload} />
                  <span>Export Users (Excel)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SEARCH & EDIT USER */}
        {activeTab === 3 && (
          <>
            <div className="drishti-fig-card animate-card-in">
              <SectionHeader icon={faMagnifyingGlass} title="Lookup User Profile" />
              <form onSubmit={handleSearchUser} autoComplete="off">
                <div className="row g-3 align-items-end">
                  <div className="col-md-9">
                    <label className="drishti-fig-label">Mobile Number / Username</label>
                    <div className="position-relative has-icon">
                      <span className="drishti-fig-input-group-icon">
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                      </span>
                      <input
                        className="form-control"
                        placeholder="Enter mobile number e.g. 9493171818"
                        value={searchUsername}
                        onChange={(e) => setSearchUsername(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-3">
                    <button type="submit" className="drishti-fig-btn drishti-fig-btn-primary w-100" disabled={searching}>
                      {searching ? (
                        'Searching...'
                      ) : (
                        <>
                          <FontAwesomeIcon icon={faMagnifyingGlass} />
                          <span>Search User</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Edit Form Card */}
            {editForm && (
              <div className="drishti-fig-card animate-card-in" style={{ borderColor: 'rgba(242, 101, 34, 0.45)' }}>
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                  <div className="d-flex flex-wrap align-items-center gap-2" style={{ fontWeight: 700, fontSize: '1.02rem', color: '#111827' }}>
                    Edit Profile &amp; Scope:{' '}
                    <span className="drishti-fig-chip">{editForm.username}</span>
                  </div>
                  <span className={`drishti-fig-status-chip ${editForm.enabled ? 'active' : 'disabled'}`}>
                    {editForm.enabled ? 'Active Account' : 'Account Disabled'}
                  </span>
                </div>

                <form onSubmit={handleEditSubmit} autoComplete="off">
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="drishti-fig-label">HRMS ID</label>
                      <input
                        className="form-control"
                        type="text"
                        value={editForm.hrmsId}
                        onChange={(e) => handleEditChange('hrmsId', e.target.value)}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="drishti-fig-label">Trusted Device ID</label>
                      <input
                        className="form-control"
                        type="text"
                        value={editForm.deviceId}
                        onChange={(e) => handleEditChange('deviceId', e.target.value)}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="drishti-fig-label">Email Address</label>
                      <input
                        className="form-control"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => handleEditChange('email', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="drishti-fig-label">First Name</label>
                      <input
                        className="form-control"
                        type="text"
                        value={editForm.firstName}
                        onChange={(e) => handleEditChange('firstName', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="drishti-fig-label">Last Name</label>
                      <input
                        className="form-control"
                        type="text"
                        value={editForm.lastName}
                        onChange={(e) => handleEditChange('lastName', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="drishti-fig-section has-divider">
                    <div className="drishti-fig-section-head">
                      <span className="drishti-fig-section-icon">
                        <FontAwesomeIcon icon={faMapLocationDot} />
                      </span>
                      <h2 className="drishti-fig-section-title">Update Geographic Row-Level Security (RLS) Scope</h2>
                    </div>
                    <div className="row g-3">
                      <div className="col-md-3">
                        <label className="drishti-fig-label">User Access Level <span className="req">*</span></label>
                        <select
                          className="form-select"
                          value={editForm.user_level}
                          onChange={(e) => handleEditChange('user_level', e.target.value)}
                        >
                          {accessLevelOptions}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="drishti-fig-label">Allowed Zone</label>
                        <select
                          className="form-select"
                          disabled={editForm.user_level === 'pan_india_user'}
                          value={editForm.zone}
                          onChange={(e) => handleEditChange('zone', e.target.value)}
                        >
                          <option value="">Select Zone</option>
                          {(zonesList.length > 0 ? zonesList : ZONES).map((z) => (
                            <option key={z} value={z}>
                              {z}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="drishti-fig-label">Allowed Circle</label>
                        <select
                          className="form-select"
                          disabled={editForm.user_level === 'pan_india_user' || editForm.user_level === 'zone_level_user'}
                          value={editForm.circle}
                          onChange={(e) => handleEditChange('circle', e.target.value)}
                        >
                          <option value="">Select Circle</option>
                          {getCircles(editForm.zone).map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="drishti-fig-label">Allowed SSA</label>
                        <select
                          className="form-select"
                          disabled={editForm.user_level !== 'ssa_level_user'}
                          value={editForm.ssa}
                          onChange={(e) => handleEditChange('ssa', e.target.value)}
                        >
                          <option value="">Select SSA</option>
                          {getSsas(editForm.circle).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="row g-3 align-items-center">
                    <div className="col-md-6">
                      <label className="drishti-fig-label">Reset Password (Leave blank to keep unchanged)</label>
                      <div className="position-relative has-icon has-eye">
                        <span className="drishti-fig-input-group-icon">
                          <FontAwesomeIcon icon={faKey} />
                        </span>
                        <input
                          className="form-control"
                          type={showResetPassword ? 'text' : 'password'}
                          placeholder="e.g. Bsnl@1234"
                          value={editForm.newPassword}
                          onChange={(e) => handleEditChange('newPassword', e.target.value)}
                        />
                        <button
                          type="button"
                          className="drishti-fig-eye"
                          onClick={() => setShowResetPassword(!showResetPassword)}
                          aria-label="Toggle reset password visibility"
                        >
                          <FontAwesomeIcon icon={showResetPassword ? faEyeSlash : faEye} />
                        </button>
                      </div>
                      <div
                        className="drishti-fig-helper"
                        style={{ color: editForm.newPassword ? getPasswordFeedback(editForm.newPassword).color : '#6b7280' }}
                      >
                        {editForm.newPassword
                          ? getPasswordFeedback(editForm.newPassword).message
                          : 'Min 8 chars with >=1 uppercase, >=1 number & >=1 special symbol'}
                      </div>
                    </div>
                    <div className="col-md-6 d-flex align-items-center gap-2">
                      <label className="drishti-fig-toggle">
                        <input
                          type="checkbox"
                          checked={editForm.enabled}
                          onChange={(e) => handleEditChange('enabled', e.target.checked)}
                        />
                        <span className="track" />
                      </label>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1f2937' }}>
                        Account Active / Enabled
                      </span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end mt-3">
                    <button type="submit" className="drishti-fig-submit" disabled={loading}>
                      {loading ? (
                        'Saving Changes...'
                      ) : (
                        <>
                          <FontAwesomeIcon icon={faPenToSquare} />
                          <span>Save User Changes</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DrishtiUserManagement;