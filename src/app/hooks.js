import { useDispatch, useSelector } from "react-redux";

// Thin wrappers so components import from one place; makes it trivial to
// add TypeScript typing later without touching every component.
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
