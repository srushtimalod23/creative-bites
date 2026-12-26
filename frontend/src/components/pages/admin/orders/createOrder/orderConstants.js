export const ORDER_TYPE_OPTIONS = [
  { value: "Dine-in", label: "Dine-in (Restaurant Table)" },
  { value: "Delivery", label: "Home Delivery" },
  { value: "Takeaway", label: "Counter Takeaway" },
];

export const TABLE_OPTIONS = [
  { value: "T-01", label: "Table T-01 (Window)" },
  { value: "T-02", label: "Table T-02" },
  { value: "T-03", label: "Table T-03" },
  { value: "T-04", label: "Table T-04 (Booth)" },
  { value: "T-05", label: "Table T-05" },
  { value: "T-06", label: "Table T-06 (Balcony)" },
  { value: "T-09", label: "Table T-09 (Terrace)" },
];

export const PAYMENT_STATUS_OPTIONS = [
  { value: "Paid (UPI)", label: "Paid (UPI)" },
  { value: "Paid (Card)", label: "Paid (Card / POS)" },
  { value: "Paid (Cash)", label: "Paid (Cash)" },
  { value: "Pending (Pay at Table)", label: "Pending (Pay at Table)" },
];

export const INITIAL_FORM_STATE = {
  customerName: "",
  customerPhone: "",
  orderType: "Dine-in",
  tableNumber: "T-01",
  deliveryAddress: "",
  paymentStatus: "Paid (UPI)",
  instructions: "",
};
