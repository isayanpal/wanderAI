import { searchDestinations } from "@/service/placeSearch";
import { useRef } from "react";
import { components } from "react-select";
import AsyncSelect from "react-select/async";

const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 300;

const styles = {
  control: (provided) => ({
    ...provided,
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid #cfe1e4",
    borderRadius: 0,
    padding: "0.5rem 0",
    color: "#0f2f3a",
    boxShadow: "none",
    cursor: "text",
    transition: "border-color 0.3s ease",
    "&:hover": {
      borderBottom: "1px solid #08707a",
    },
  }),
  input: (provided) => ({
    ...provided,
    color: "#0f2f3a",
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.5rem",
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#5f7c86",
    fontFamily: "'Playfair Display', serif",
    fontWeight: "400",
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#0f2f3a",
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.5rem",
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: "#e3eff1",
    border: "1px solid #cfe1e4",
    borderRadius: "4px",
    marginTop: "0.8rem",
    padding: "0.5rem",
    boxShadow: "0 20px 40px rgba(15,47,58,0.15)",
    zIndex: 9999,
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isFocused ? "rgba(8, 112, 122, 0.12)" : "transparent",
    color: state.isFocused ? "#08707a" : "#4a6770",
    padding: "10px 15px",
    borderRadius: "3px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  }),
};

// OpenStreetMap data requires a visible credit wherever results are shown.
const Menu = ({ children, ...props }) => (
  <components.Menu {...props}>
    {children}
    <div className="border-t border-wa-hairline px-[15px] pt-2 pb-0.5 text-[11px] text-wa-muted">
      Search by{" "}
      <a href="https://photon.komoot.io/" target="_blank" className="underline">
        Photon
      </a>
      , data ©{" "}
      <a href="https://www.openstreetmap.org/copyright" target="_blank" className="underline">
        OpenStreetMap contributors
      </a>
    </div>
  </components.Menu>
);

export default function DestinationSelect({ onChange }) {
  const timer = useRef();
  const failed = useRef(false);

  // A superseded search never resolves; react-select only waits for the latest one.
  const loadOptions = (input) => {
    clearTimeout(timer.current);
    if (input.trim().length < MIN_QUERY_LENGTH) return Promise.resolve([]);
    return new Promise((resolve) => {
      timer.current = setTimeout(async () => {
        try {
          const options = await searchDestinations(input);
          failed.current = false;
          resolve(options);
        } catch (error) {
          console.error("Error searching destinations:", error);
          failed.current = true;
          resolve([]);
        }
      }, DEBOUNCE_MS);
    });
  };

  const noOptionsMessage = ({ inputValue }) => {
    if (inputValue.trim().length < MIN_QUERY_LENGTH) return "Type a city, state or country";
    return failed.current ? "Search is unavailable. Try again." : "No places found";
  };

  return (
    <AsyncSelect
      aria-label="Destination"
      placeholder="Where to?"
      loadOptions={loadOptions}
      onChange={onChange}
      // Photon already ranks matches, including spellings the typed text does not contain.
      filterOption={null}
      noOptionsMessage={noOptionsMessage}
      loadingMessage={() => "Searching..."}
      components={{ Menu }}
      styles={styles}
    />
  );
}
