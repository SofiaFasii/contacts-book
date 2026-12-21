import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/filterSlice"

export default function Filter() {
    const dispatch = useDispatch()
    const filter = useSelector(state => state.filters)
    const handleChange = e => {
        dispatch(setFilter(e.target.value))
    }
  return (
    <>
      <label>
        Find contacts by name
        <input
          type="text"
          placeholder="Search..."
          name="filter"
          value={filter}
          onChange={handleChange}
        />
      </label>
    </>
  );
}