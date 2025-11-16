// This utility will load JSON, CSV, excel files and supply test data
import fs from 'fs';
import path from 'path';
import {parse} from 'csv-parse/sync';

export class DataProvider {
    static loadJSON(fileName: string): any {
            const filePath = path.join(__dirname, '..', 'test-data', fileName);
        const raw = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(raw);
    }

    static loadCSV(fileName: string): any[] {
           const filePath = path.join(__dirname, '..', 'test-data', fileName);
        const raw = fs.readFileSync(filePath, 'utf-8');
        return parse(raw, {
            columns: true,
            skip_empty_lines: true
        });
    }
}