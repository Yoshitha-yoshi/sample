import Papa from "papaparse";

export const loadCSV = (path) =>
  new Promise((resolve, reject) => {
    Papa.parse(path, {
      header: true,
      download: true,
      dynamicTyping: true,
      complete: (result) => resolve(result.data),
      error: (err) => reject(err),
    });
  });