let configCache = null;

const getConfig = async () => {
  if (configCache) return configCache;
  const response = await fetch('/config.json', { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Failed to fetch config: ${response.status}`);
  }
  configCache = await response.json();
  return configCache;
};

export const getDealerUrl = async () => {
  const config = await getConfig();
  return config.DealerUrl;
};
export const getReconcillationUrl = async () => {
  const config = await getConfig();
  return config.Reconcillationurl;
};
export const getDeffered = async () => {
  const config = await getConfig();
  return config.Deferredurl;
};

export const getMNPUrl = async () => {
  const config = await getConfig();
  return config.Mnpurl;
};

export const getFranchiseUrl = async () => {
  const config = await getConfig();
  return config.Franchiseurl;
};

export const getFrcUrl = async () => {
  const config = await getConfig();
  return config.Frcurl;
};

export const getCbpUrl = async () => {
  const config = await getConfig();
  return config.Cbpurl;
};

export const getAppuserurl = async () => {
  const config = await getConfig();
  return config.Appuserurl;
};
export const getSimUrl = async () => {
  const config = await getConfig();
  return config.SimUrl;

};
export const getScmUpgradeUrl = async () => {
  const config = await getConfig();
  return config.SimUpgradeurl;
};
export const getWalletUrl = async () => {
  const config = await getConfig();
  return config.WalletUrl;
};
export const getUserurl = async () => {
  const config = await getConfig();
  return config.Userurl;
};
export const getPlansurl = async () => {
  const config = await getConfig();
  return config.Plansurl;
};
export const getTransactionurl = async () => {
  const config = await getConfig();
  return config.Transactionurl;
};
export const getBaseurlLocal = async () => {
  const config = await getConfig();
  return config.BaseurlLocal;
};
export const getLandlineUrl = async () => {
  const config = await getConfig();
  return config.LandlineUrl;
};
export const getSouthUrl = async () => {
  const config = await getConfig();
  return config.SouthUrl;
};
export const getbaseurlotp = async () => {
  const config = await getConfig();
  return config.baseurlotp;
};
export const getStockUrl = async () => {
  const config = await getConfig();
  return config.StockUrl;
};
export const getPostpaidurl = async () => {
  const config = await getConfig();
  return config.Postpaidurl;
};
export const getEauctionurl = async () => {
  const config = await getConfig();
  return config.EAuction;
};

export const getSimUpgradeUrl = async () => {
  const config = await getConfig();
  return config.SimUpgradeurl;
};

export const getCAFUrl = async () => {
  const config = await getConfig();
  return config.CAFurl;
};

export const getFosUrl = async () => {
  const config = await getConfig();
  return config.FOSurl;
};


export const getDataMigrationUrl = async () => {
  const config = await getConfig();
  return config.DataMigrationUrl;
};

