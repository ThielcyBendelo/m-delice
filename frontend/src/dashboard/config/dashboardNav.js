import {
  FaBuilding,
  FaChartBar,
  FaCoins,
  FaCreditCard,
  FaFileInvoiceDollar,
  FaFileMedical,
  FaHeartbeat,
  FaHome,
  FaShieldAlt,
  FaUserCircle,
  FaUsers,
  FaUserShield,
  FaWhatsapp,
} from 'react-icons/fa';

export const STAFF_ROLES = new Set([
  'admin',
  'agent',
  'underwriter',
  'claims_manager',
  'finance',
]);

export const ROLE_LABELS = {
  admin: 'Administrateur',
  agent: 'Agent',
  underwriter: 'Souscripteur',
  finance: 'Finance',
  claims_manager: 'Gestionnaire sinistres',
  diaspora: 'Client diaspora',
  client: 'Client assuré',
};

export const DASHBOARD_NAV_ITEMS = [
  { path: '/dashboard', label: 'Vue d’ensemble', icon: FaHome, roles: 'all', exact: true },
  { path: '/dashboard/verification', label: 'Vérification', icon: FaShieldAlt, roles: 'staff' },
  { path: '/dashboard/claims', label: 'Sinistres', icon: FaFileMedical, roles: ['admin', 'agent', 'underwriter', 'claims_manager'] },
  { path: '/dashboard/clients', label: 'Bénéficiaires', icon: FaUsers, roles: 'staff' },
  { path: '/dashboard/subscribers', label: 'Souscripteurs', icon: FaUserShield, roles: 'staff' },
  { path: '/dashboard/payments', label: 'Paiements', icon: FaCreditCard, roles: 'all' },
  { path: '/dashboard/invoices', label: 'Factures & quittances', icon: FaFileInvoiceDollar, roles: 'all' },
  { path: '/dashboard/analytics', label: 'Analyses & statistiques', icon: FaChartBar, roles: 'staff' },
  { path: '/dashboard/messages', label: 'Communications', icon: FaWhatsapp, roles: 'staff' },
  { path: '/dashboard/finance', label: 'Contrôle financier', icon: FaCoins, roles: ['admin', 'finance'] },
  { path: '/dashboard/organizations', label: 'Organisations', icon: FaBuilding, roles: ['admin'] },
  { path: '/dashboard/regions', label: 'Régions & agents', icon: FaUsers, roles: ['admin'] },
  { path: '/dashboard/health', label: 'Santé du système', icon: FaHeartbeat, roles: ['admin'] },
  { path: '/dashboard/profile', label: 'Mon profil', icon: FaUserCircle, roles: 'all' },
];

/**
 * Vérifie si un rôle donné a accès à un module du dashboard.
 */
export function canAccessDashboardItem(item, role) {
  const normalizedRole = String(role || 'client').trim().toLowerCase();
  if (item.roles === 'all') return true;
  if (item.roles === 'staff') return STAFF_ROLES.has(normalizedRole);
  return Array.isArray(item.roles) && item.roles.includes(normalizedRole);
}

/**
 * Retourne toutes les pages du dashboard accessibles pour le rôle donné.
 */
export function getAccessibleDashboardItems(role) {
  return DASHBOARD_NAV_ITEMS.filter((item) => canAccessDashboardItem(item, role));
}
