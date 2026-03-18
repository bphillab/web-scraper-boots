import { crawlSiteAsync } from "./crawl";
import {writeJSONReport} from "./report";

async function main() {
    if (process.argv.length < 3) {
        console.log("no website provided");
        process.exit(1);
    }
    const baseURL = process.argv[2];
    const maxConcurrency = parseInt(process.argv[3] ?? "5");
    const maxPages = parseInt(process.argv[4] ?? "1000");

    console.log(`starting crawl of: ${baseURL}...`);

    const pages = await crawlSiteAsync(baseURL,maxConcurrency,maxPages);
    writeJSONReport(pages, "report.json");
    console.log("Finished crawling.");
    const firstPage = Object.values(pages)[0]
    if (firstPage) {
        console.log(
            `First page record: ${firstPage["url"]} - ${firstPage["heading"]}`,
        );
    }

    process.exit(0);
}

main();
