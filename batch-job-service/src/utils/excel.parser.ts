// services/batch-job-service/src/utils/excel.parser.ts

import * as xlsx from 'xlsx';
import * as fs from 'fs'; 
import { extname } from 'path'; 

type RawRow = {
  first_name?: string;
  last_name?: string;
  email?: string;
  car_make?: string;
  car_model?: string;
  vin?: string;
  manufactured_date?: string | Date;
};

export async function parseExcelFile(filePath: string): Promise<any[]> {
  let workbook: xlsx.WorkBook;

  
  const extension = extname(filePath).toLowerCase();
 //csv read
  if (extension === '.csv') {
    console.log('[ExcelParser] Reading file as CSV...');
    const csvData = fs.readFileSync(filePath, 'utf-8');
    
    workbook = xlsx.read(csvData, {
      type: 'string',
      raw: true,
      cellDates: true,
      FS: ',',
    });
  } else {
   //xlsx read
    console.log('[ExcelParser] Reading file as XLSX...');
    workbook = xlsx.readFile(filePath, { cellDates: true });
  }

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName]; // Convert the sheet into JSON rows, preserving Date objects

  const rows: RawRow[] = xlsx.utils.sheet_to_json<RawRow>(sheet, { raw: true });

  const parsed: any[] = [];

  for (const row of rows) {
    const rawValue = row.manufactured_date; // Use the Date object directly if provided; otherwise parse the string into a Date

    const manufactured_date =
      rawValue instanceof Date ? rawValue : new Date(rawValue as string); // Skip rows where the date is invalid

    if (isNaN(manufactured_date.getTime())) {
      console.warn(
        '[ExcelParser] Skipping row due to invalid manufactured_date:',
        row,
      );
      continue;
    } // Trim whitespace from string fields and assemble the clean record

    parsed.push({
      first_name: row.first_name?.toString().trim(),
      last_name: row.last_name?.toString().trim(),
      email: row.email?.toString().trim(),
      car_make: row.car_make?.toString().trim(),
      car_model: row.car_model?.toString().trim(),
      vin: row.vin?.toString().trim(),
      manufactured_date,
    });
  }

  return parsed;
}
