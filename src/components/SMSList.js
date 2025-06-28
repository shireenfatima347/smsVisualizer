import React from "react";

function SMSList({ data }) {
  return (
    <div>
      <h2>📜 SMS List</h2>
      <ul>
        {data.map((sms) => (
          <li key={sms.id}>
            <strong>[{sms.category}]</strong> - {sms.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SMSList;
