import React from "react";
import CustomerLayout from "../../layout/CustomerLayout";
import CustomerBooking from "./CustomerBooking";

export default function Customers() {
  return (
    <CustomerLayout>
      <CustomerBooking />
    </CustomerLayout>
  );
}
