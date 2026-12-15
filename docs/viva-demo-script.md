# TRACKPATH — Live Demonstration & Viva Script

## Before the demonstration

1. Open the `TRACKPATH` folder in VS Code.
2. Open Terminal in that folder.
3. Run `chmod +x run.sh` once, then `./run.sh`.
4. Open `http://localhost:8000` in Chrome.
5. Keep the Delhivery website ready in another tab.
6. Keep Chrome DevTools ready (`Cmd + Option + I`).

Do not present placeholder or unverified request values as measured facts. Use your final Network-panel screenshots and observation table.

---

## 5-minute demonstration script

### 1. Introduction — 30 seconds

"Good morning. My case study is TRACKPATH — Tracing a Request in a Courier Tracking Portal. The objective is to understand what happens between a customer clicking the Track button and a tracking result appearing in the browser.

This is an investigation project. I use a public courier website and Chrome Developer Tools to observe browser-visible network activity. TRACKPATH is the report interface that organizes the observations, request flow, evidence and analysis."

### 2. Show the TRACKPATH website — 45 seconds

"Here is my TRACKPATH dashboard. The overview explains the purpose of the investigation. The Observations section contains the request table. I can filter requests by resource type, such as document, stylesheet, script, image, font and Fetch/XHR.

The filters are implemented using JavaScript. The page is static because the assignment asks us to investigate an existing public website; it does not ask us to build a complete courier backend."

Click each filter briefly, then select All.

### 3. Demonstrate the real courier action — 60 seconds

"Now I will open the public Delhivery tracking portal. I select the AWB tracking option, enter the test value used in my observation, and click Track Order.

I have opened Chrome Developer Tools and selected the Network tab. I enable Disable cache and keep No throttling selected for the normal run. I clear the log before repeating the action so that the requests are easier to identify."

Perform the action live if the website accepts the test value. Do not claim a parcel was found if the website returns an invalid-AWB message.

### 4. Explain the Network panel — 75 seconds

"The Network panel records requests made by the browser. Each row represents a resource or request. I inspect the request URL, method, status code, content type, transferred size and duration.

The document request loads the page structure. Stylesheets control appearance. Scripts provide page behaviour. Images and fonts provide visual assets. Fetch or XHR requests can retrieve tracking data without reloading the entire page.

Here I select the tracking Fetch/XHR request and inspect its Headers, Response and Timing tabs. This helps me distinguish the HTTP response from the application message inside the response."

Point to one real row for each field. Use the actual values in the final capture.

### 5. Explain the Slow 4G comparison — 45 seconds

"For the second run, I keep Disable cache enabled, change the network throttling setting to Slow 4G, clear the log, reload and repeat the same tracking action.

I compare the total load time and request count using the same Network filters. The request count should not be interpreted without checking the filters, because browser extensions and non-network data entries can affect the total shown."

Show the two final Network-panel screenshots and quote only verified figures.

### 6. Explain the sequence diagram — 45 seconds

"This diagram shows the logical request-response path. The user interacts with the browser. DNS resolves the domain when needed. The browser sends an HTTP request to the web server. The application server processes the request and may access the database. The response returns to the browser, which displays the result.

The browser-visible requests can be inspected in DevTools. The private application-server processing and database query are conceptual parts of the architecture; they are not directly visible from the public website."

### 7. Analytical questions — 60 seconds

"HTTP 200 means the HTTP request succeeded, but the application response can still say that the AWB is invalid. HTTP 304 means a cached resource has not changed and can be reused. HTTP 404 means the requested resource or route was not found.

A second visit can be faster because the browser may reuse cached resources. For delays, the frontend team can optimize images, scripts and rendering. The backend team can investigate API response time, application processing and database queries. The Timing tab helps determine which part is actually slow."

### 8. Closing — 15 seconds

"Through this case study, I demonstrated how to inspect browser network activity, classify HTTP resources, understand the request-response cycle and compare normal and throttled network conditions. Thank you."

---

## Questions you should be ready for

**Is TRACKPATH itself a courier tracking system?**  
No. It is an investigation dashboard. The actual tracking action is observed on Delhivery's public portal.

**Why is there no backend or database in your project?**  
The assigned problem asks us to inspect a public website using browser developer tools. It asks us to explain the client-server architecture, not implement a new courier service.

**Why do you show a database in the sequence diagram?**  
The database is part of the conceptual server-side architecture. DevTools does not expose the private database query of a public website.

**Does HTTP 200 mean the parcel was found?**  
No. It means the HTTP request succeeded. The response body may still report an invalid or unavailable tracking number.

**What is Fetch/XHR?**  
It is a browser request made by JavaScript to retrieve data asynchronously without reloading the whole page.

**What does Disable cache do?**  
It prevents the browser from using its normal HTTP cache while DevTools is open, making the capture more suitable for observing resource downloads.

**Why use Slow 4G?**  
It simulates a slower network so that we can compare request timing and page loading behaviour.

**What is the difference between frontend and backend delay?**  
Frontend delay can come from large assets, JavaScript execution or rendering. Backend delay can come from server processing, API work or database queries. Network timing helps distinguish them.

**Why use Google Fonts?**  
Google Fonts supplies the Manrope and DM Mono typefaces used in the interface. It is a presentation dependency, not part of the courier tracking API investigation.
