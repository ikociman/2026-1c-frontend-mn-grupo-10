export const bookingInitialState = {
  mode: "procedure",
  sede: "",
  procedimiento: null,
  doctor: null,
  fecha: null,
  slot: null,
  sedes: [],
  procedures: [],
  doctors: [],
  isModalOpen: false,
  timeSlots: [],
  isLoadingSlots: false,
  isLoadingSedes: true,
};

export function bookingReducer(state, action) {
  switch (action.type) {
    case "SET_SEDES":
      return { ...state, sedes: action.payload, isLoadingSedes: false };

    case "SET_DOCTORS":
      return { ...state, doctors: action.payload };

    case "SET_PROCEDURES":
      return { ...state, procedures: action.payload };

    case "SET_MODE":
      return {
        ...bookingInitialState,
        mode: action.payload,
        sedes: state.sedes,
        isLoadingSedes: state.sedes.length > 0 ? false : true,
      };

    case "SET_SEDE":
      return {
        ...state,
        sede: action.payload,
        procedimiento: null,
        fecha: null,
        slot: null,
      };

    case "SET_PROCEDIMIENTO":
      return { ...state, procedimiento: action.payload, fecha: null, slot: null };

    case "SET_DOCTOR":
      return {
        ...state,
        doctor: action.payload,
        procedimiento: null,
        sede: "",
        fecha: null,
        slot: null,
      };

    case "SET_DOCTOR_PROCEDIMIENTO":
      return { ...state, procedimiento: action.payload, sede: "", fecha: null, slot: null };

    case "SET_DOCTOR_SEDE":
      return { ...state, sede: action.payload, fecha: null, slot: null };

    case "SET_FECHA":
      return { ...state, fecha: action.payload, slot: null };

    case "OPEN_MODAL":
      return {
        ...state,
        isModalOpen: true,
        isLoadingSlots: true,
        slot: null,
        timeSlots: [],
      };

    case "SET_TIME_SLOTS":
      return { ...state, timeSlots: action.payload, isLoadingSlots: false };

    case "CLEAR_TIME_SLOTS":
      return { ...state, timeSlots: [], isLoadingSlots: false, slot: null };

    case "SELECT_SLOT":
      return { ...state, slot: action.payload };

    case "CLOSE_MODAL":
      return { ...state, isModalOpen: false };

    case "RESET":
      return {
        ...bookingInitialState,
        mode: state.mode,
        sedes: state.sedes,
        doctors: state.doctors,
        procedures: state.procedures,
        isLoadingSedes: false,
      };

    default:
      return state;
  }
}
