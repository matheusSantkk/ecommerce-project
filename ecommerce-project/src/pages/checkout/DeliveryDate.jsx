import dayjs from "dayjs";

export function DeliveryDate({selectDeliveryOptions}) {
  return (
    <div className="delivery-date">
      Delivery date:{" "}
      {dayjs(selectDeliveryOptions.estimatedDeliveryTimeMs).format(
        "dddd, MMMM D",
      )}
    </div>
  );
}
