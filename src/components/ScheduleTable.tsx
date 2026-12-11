import { INSTALLMENT_SCHEDULE, PROGRAM_PRICE, formatDollars } from "../content/program";

export function ScheduleTable() {
  return (
    <table className="schedule">
      <caption>
        Four-payment plan. Four payments of $300. Total {formatDollars(PROGRAM_PRICE)}. No added fee.
      </caption>
      <thead>
        <tr>
          <th scope="col">Payment</th>
          <th scope="col">When</th>
          <th scope="col">Amount</th>
        </tr>
      </thead>
      <tbody>
        {INSTALLMENT_SCHEDULE.map((row) => (
          <tr key={row.id}>
            <th scope="row">{row.label}</th>
            <td>{row.when}</td>
            <td>{formatDollars(row.amount)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" colSpan={2}>
            Total
          </th>
          <td>{formatDollars(PROGRAM_PRICE)}</td>
        </tr>
      </tfoot>
    </table>
  );
}
