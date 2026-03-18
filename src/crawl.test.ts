import { expect, test } from 'vitest';
import {
    getFirstParagraphFromHTML,
    getHeadingFromHTML,
    normalizeUrl, getURLsFromHTML, getImagesFromHTML, extractPageData
} from "./crawl";

test("Normalize https end /", () => {expect(
    normalizeUrl("https://www.boot.dev/blog/path/")).toBe("www.boot.dev/blog/path")
})

test("Normalize https", () => {expect(
    normalizeUrl("https://www.boot.dev/blog/path")).toBe("www.boot.dev/blog/path")
})

test("Normalize http end /", () => {expect(
    normalizeUrl("http://www.boot.dev/blog/path/")).toBe("www.boot.dev/blog/path")
})

test("Normalize http",()=>{expect(
    normalizeUrl("http://www.boot.dev/blog/path")).toBe("www.boot.dev/blog/path")
})

test("example page", () => {expect(getHeadingFromHTML("<html>\n" +
    "  <body>\n" +
    "    <h1>Welcome to Boot.dev</h1>\n" +
    "    <main>\n" +
    "      <p>Learn to code by building real projects.</p>\n" +
    "      <p>This is the second paragraph.</p>\n" +
    "    </main>\n" +
    "  </body>\n" +
    "</html>\n" +
    "\n")).toBe("Welcome to Boot.dev")})

test("example page h2", () => {expect(getHeadingFromHTML("<html>\n" +
    "  <body>\n" +
    "    <h2>Welcome to Boot.dev</h2>\n" +
    "    <main>\n" +
    "      <p>Learn to code by building real projects.</p>\n" +
    "      <p>This is the second paragraph.</p>\n" +
    "    </main>\n" +
    "  </body>\n" +
    "</html>\n" +
    "\n")).toBe("Welcome to Boot.dev")})

test("example page no h1 or h2", () => {expect(getHeadingFromHTML("<html>\n" +
    "  <body>\n" +
    "    <a>Welcome to Boot.dev</a>\n" +
    "    <main>\n" +
    "      <p>Learn to code by building real projects.</p>\n" +
    "      <p>This is the second paragraph.</p>\n" +
    "    </main>\n" +
    "  </body>\n" +
    "</html>\n" +
    "\n")).toBe("")})

test("paragraph extract", () => {expect(getFirstParagraphFromHTML("<html>\n" +
    "  <body>\n" +
    "    <a>Welcome to Boot.dev</a>\n" +
    "    <main>\n" +
    "      <p>Learn to code by building real projects.</p>\n" +
    "      <p>This is the second paragraph.</p>\n" +
    "    </main>\n" +
    "  </body>\n" +
    "</html>\n" +
    "\n")).toBe("Learn to code by building real projects.")})

test("paragraph extract", () => {expect(getFirstParagraphFromHTML("<html>\n" +
    "  <body>\n" +
    "    <a>Welcome to Boot.dev</a>\n" +
    "    <main>\n" +
    "    </main>\n" +
    "  </body>\n" +
    "</html>\n" +
    "\n")).toBe("")})

test("url extract", () => {
    expect(getURLsFromHTML("<html>\n" +
        "  <body>\n" +
        "    <a href=\"https://crawler-test.com\">Go to Boot.dev</a>\n" +
        "    <img src=\"/logo.png\" alt=\"Boot.dev Logo\" />\n" +
        "  </body>\n" +
        "</html>","https://crawler-test.com")).toStrictEqual(["https://crawler-test.com/"])
})

test("no url extract", () => {
    expect(getURLsFromHTML("<html>\n" +
        "  <body>\n" +
        "    <p>Go to Boot.dev</p>\n" +
        "  </body>\n" +
        "</html>","https://crawler-test.com")).toStrictEqual([])
})

test("getURLsFromHTML absolute", () => {
    const inputURL = "https://crawler-test.com";
    const inputBody = `<html><body><a href="/path/one"><span>Boot.dev</span></a></body></html>`;

    const actual = getURLsFromHTML(inputBody, inputURL);
    const expected = ["https://crawler-test.com/path/one"];

    expect(actual).toEqual(expected);
});

test("img url extract", () => {
    expect(getImagesFromHTML("<html>\n" +
        "  <body>\n" +
        "    <a href=\"https://crawler-test.com\">Go to Boot.dev</a>\n" +
        "    <img src=\"/logo.png\" alt=\"Boot.dev Logo\" />\n" +
        "  </body>\n" +
        "</html>","https://crawler-test.com")).toStrictEqual(["https://crawler-test.com/logo.png"])
})

test("getImagesFromHTML relative", () => {
    const inputURL = "https://crawler-test.com";
    const inputBody = `<html><body><img src="/logo.png" alt="Logo"></body></html>`;

    const actual = getImagesFromHTML(inputBody, inputURL);
    const expected = ["https://crawler-test.com/logo.png"];

    expect(actual).toEqual(expected);
});

test("extractPageData basic", () => {
    const inputURL = "https://crawler-test.com";
    const inputBody = `
    <html><body>
      <h1>Test Title</h1>
      <p>This is the first paragraph.</p>
      <a href="/link1">Link 1</a>
      <img src="/image1.jpg" alt="Image 1">
    </body></html>
  `;

    const actual = extractPageData(inputBody, inputURL);
    const expected = {
        url: "https://crawler-test.com",
        heading: "Test Title",
        first_paragraph: "This is the first paragraph.",
        outgoing_links: ["https://crawler-test.com/link1"],
        image_urls: ["https://crawler-test.com/image1.jpg"],
    };

    expect(actual).toEqual(expected);
});
