import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "./home.module.css";
import { read, utils } from "xlsx";
import { parseRegistryFromSheetJson } from "@/entities/registry";
export const Home = () => {
  const [, setFile] = useState<File | null>(null);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (!(result instanceof ArrayBuffer)) return;
      const wb = read(result, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = utils.sheet_to_json<Record<string, unknown>>(ws);
      const registry = parseRegistryFromSheetJson(data);
      console.log(registry);
    };
    reader.readAsArrayBuffer(selected);
  };
  return (
    <div className={styles.home}>
      <h1>Upload excel file</h1>
      <input type="file" accept=".xlsx" onChange={handleFileUpload} />
      {/* {file && <RegistryTable file={file} />} */}
    </div>
  );
};
