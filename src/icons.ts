/**
 * Centralized MUI icon imports for Vite 8 compatibility.
 * Subpath default imports (e.g. `@mui/icons-material/ArrowBack`) can resolve to
 * module namespace objects instead of components under Rolldown pre-bundling.
 */
export {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  LocalShippingOutlined as LocalShippingOutlinedIcon,
  AccessTimeOutlined as AccessTimeOutlinedIcon,
  PlaceOutlined as PlaceOutlinedIcon,
  FlagOutlined as FlagOutlinedIcon,
  ScaleOutlined as ScaleOutlinedIcon,
  Inventory2Outlined as Inventory2OutlinedIcon,
  PublicOutlined as PublicOutlinedIcon,
} from "@mui/icons-material";
