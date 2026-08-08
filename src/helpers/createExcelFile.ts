import * as XLSX from 'xlsx'
import type { Header } from "vue3-easy-data-table";

const createExcel = (headers: Header[], items: any[], filename: string) => {
  console.log("create excel >>> ");
  const data: any[] = [];
  if (headers.length > 0) {
    data.push(headers.map((header) => header.text));
  }
  
  if (items.length > 0) {
    items.forEach((row) => {
      data.push(headers.map((col) => row[col.value]));
    });
  }
  var worksheet = XLSX.utils.aoa_to_sheet(data);
  var newWorkbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(newWorkbook, worksheet, "SheetJS");
  XLSX.writeFile(newWorkbook, `${filename}.xlsx` || "document.xlsx");
};

export default createExcel;
