import React from 'react';
import data from "../../App/dashboard/data.json"
import { DataTable } from "@/components/data-table"
const Read = () => {
  return (
    <div>
      <DataTable data={data} />
    </div>
  );
}

export default Read;
