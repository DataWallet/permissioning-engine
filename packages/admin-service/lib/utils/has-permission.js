/**
 *
 * @param {import('@datawallet/common/utils/admin-dashboard-roles').Permission[]} permissions
 */
export default function hasPermission(permissions) {
  return (req, res, next) => {
    const hasAllRequiredPermissions = permissions.every(p =>
      req.user.permissions.includes(p),
    );

    if (!hasAllRequiredPermissions) {
      res.status(403).json({
        code: 403,
        error: `You don't have the permission to do that (requires: ${permissions.join(
          ', ',
        )})`,
      });
      return;
    }

    next();
  };
}
