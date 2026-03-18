import {ExtractedPageData} from "./crawl";
import * as fs from "node:fs";

export function writeJSONReport(
    pageData: Record<string, ExtractedPageData>,
    filename = "report.json",
): void {
    const sorted = Object.values(pageData).sort((a, b) => a.url.localeCompare(b.url))
    const json = JSON.stringify(sorted, null, 2);
    fs.writeFileSync(filename, json);
}
