// Barrel re-export — webpack resolves .js before .jsx, so we forward everything
// from the canonical AuthContext.jsx to avoid a duplicate-context crash.
export { AuthProvider, useAuth } from './AuthContext.jsx';