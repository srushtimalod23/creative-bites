export const defaultDeliveryAddress = {
  type: "Home",
  name: "Srushti Malod",
  phone: "+91 98765 43210",
  address: "123, Main Road, Near City Center",
  city: "Kolhapur",
  state: "Maharashtra",
  pincode: "416001",
};

export const paymentOptions = [
  {
    id: "cod",
    title: "Cash",
    subtitle: "On delivery",
    type: "user",
  },
  {
    id: "upi",
    title: "UPI",
    subtitle: "GPay / PhonePe",
    type: "upi",
  },
  {
    id: "card",
    title: "Card",
    subtitle: "Debit / Credit",
    type: "card",
  },
];
