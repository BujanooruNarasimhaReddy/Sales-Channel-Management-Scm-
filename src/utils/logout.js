const getLogoutUrl = (baseUrl, username) =>
  `${baseUrl}/ctopup-user-api/scmlogout?username=${username}`;

const cleanUsername = (username) =>
  username ? String(username).replace(/"/g, "") : "";

export const fireLogout = (baseUrl, username) => {
  const username1 = cleanUsername(username);
  if (!baseUrl || !username1) return;

  const url = getLogoutUrl(baseUrl, username1);

  try {
    navigator.sendBeacon(url);
  } catch (e) {
    console.error("sendBeacon failed:", e);
  }

  try {
    new Image().src = url;
  } catch (e) {
    console.error("Image beacon failed:", e);
  }

  fetch(url, { method: "GET", keepalive: true }).catch(() => {});
};

export const logoutAndRedirect = (baseUrl, username) => {
  fireLogout(baseUrl, username);
  localStorage.clear();
  sessionStorage.clear();
  window.location.replace("/");
};