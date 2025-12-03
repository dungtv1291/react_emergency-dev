import { Table as ReactTable } from '@tanstack/react-table';
import ExcelJS from 'exceljs';
import saveAs from 'file-saver';
/**
 * Exports table data to Excel file
 * @param table - React Table instance containing the data to export
 * @param fileName - Name of the Excel file to be downloaded
 * @returns Promise<void> - Downloads Excel file to user's device
 */

export const exportToExcel = async <T>(
  table: ReactTable<T>,
  fileName: string
) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Sheet1');

  // Get filtered and sorted data from table
  const filteredData = table.getFilteredRowModel().rows.map((row) => {
    const rowData: any = {};

    // Iterate through each column to get display value
    table.getAllColumns().forEach((column) => {
      if (column.columnDef.id) {
        const columnId = column.columnDef.id;
        if (columnId && columnId !== 'row-color') {
          // Get cell value from table
          const cellValue = row.getValue(columnId);
          const processedValue = Array.isArray(cellValue)
            ? cellValue.join(' ').replace(/\n/g, ' ') ?? ''
            : cellValue?.toString().replace(/\n/g, ' ') ?? '';

          // Get header text from column definition
          const headerText =
            typeof column.columnDef.header === 'string'
              ? column.columnDef.header
              : column.columnDef.id || columnId;
          rowData[headerText] = processedValue;
        }
      }
    });

    return rowData;
  });

  // Prepare headers
  const headerTexts = table
    .getHeaderGroups()
    .flatMap((headerGroup) =>
      headerGroup.headers.map((header) => {
        // If you use accessorKey or header is string
        const headerContent = header.column.columnDef.header;
        // If headerContent is function (e.g.: ({ column }) => <DataTableColumnHeader ... />)
        // then try to get title from props if available
        let extractedTitle = '';
        if (typeof headerContent === 'string') {
          extractedTitle = headerContent;
        } else if (typeof headerContent === 'function') {
          // Try to call function with mock context to get title if available
          try {
            // Create mock context with column that has title
            const mockContext = {
              column: header.column,
              header: header,
              table: table
            };
            const headerElement = headerContent(mockContext);
            // If it's a React element and has props.title then extract it
            if (
              headerElement &&
              typeof headerElement === 'object' &&
              'props' in headerElement &&
              headerElement.props &&
              headerElement.props.title
            ) {
              extractedTitle = headerElement.props.title;
            }
          } catch (e) {
            // fallback if unable to get
            extractedTitle = header.column.columnDef.id || '';
          }
        } else {
          extractedTitle = header.column.columnDef.id || '';
        }
        return extractedTitle;
      })
    )
    .filter(Boolean); // filter out empty values if any
  // Add headers
  if (headerTexts.length > 0) {
    worksheet.addRow(headerTexts);
    // Style header row
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: '000000' } };
    });
  }

  // Add data rows
  filteredData.forEach((rowData) => {
    const rowValues = Object.values(rowData);
    worksheet.addRow(rowValues);
  });

  // Adjust column width based on column size
  let isRowColor = false;
  table.getAllColumns().forEach((column, index) => {
    // Skip if it's row-color
    if (column.columnDef.id === 'row-color') {
      isRowColor = true;
      return;
    }
    // Get size from columnDef, default to 80px if not available
    const columnSize = column.columnDef.size ?? 80;
    const width = Math.floor(columnSize / 5);
    worksheet.getColumn(index + 1 + (isRowColor ? 1 : 0)).width = width;
  });

  // Generate buffer and download
  const buffer = await workbook.xlsx.writeBuffer();
  saveAs(new Blob([buffer]), `${fileName}.xlsx`);
};
